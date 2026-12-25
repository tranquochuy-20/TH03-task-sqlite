import React, { useState, useEffect } from 'react';
import { Platform } from 'react-native';

import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
  Alert,
  ActivityIndicator,
  StatusBar
} from 'react-native';

import {
  initDatabase,
  getTasks,
  insertTask,
  updateTask,
  deleteTask
} from './src/db/tasksDb';

import TaskRow from './src/components/TaskRow';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [keyword, setKeyword] = useState('');

  const [editingId, setEditingId] = useState(null);

  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');

  const refreshTasks = async (search = keyword) => {
    try {
      const data = await getTasks(search);
      setTasks(data);
      setError('');
    } catch (err) {
      setError('Không thể tải dữ liệu công việc.');
      console.log(err);
    }
  };

  const startApp = async () => {
    try {
      setError('');
      setReady(false);

      await initDatabase();

      setReady(true);
      await refreshTasks('');
    } catch (err) {
      setError('Không thể kết nối cơ sở dữ liệu SQLite.');
      console.log(err);
    }
  };

  useEffect(() => {
    startApp();
  }, []);

  const handleSave = async () => {
    const value = title.trim();

    if (!value) {
      Alert.alert(
        'Thông báo',
        'Vui lòng nhập tên công việc!'
      );
      return;
    }

    try {
      if (editingId !== null) {
        const task = tasks.find(
          item => item.id === editingId
        );

        await updateTask(
          editingId,
          value,
          task ? task.completed : false
        );

        Alert.alert('Thành công', 'Đã cập nhật công việc!');
      } else {
        await insertTask(value);

        Alert.alert('Thành công', 'Đã thêm công việc!');
      }

      setTitle('');
      setEditingId(null);

      await refreshTasks();
    } catch (err) {
      Alert.alert('Lỗi', 'Không thể lưu công việc.');
      console.log(err);
    }
  };

  const handleEdit = (task) => {
    setTitle(task.title);
    setEditingId(task.id);
  };


const handleDelete = async (id) => {
  const confirmDelete = async () => {
    try {
      await deleteTask(Number(id));

      if (editingId === id) {
        setEditingId(null);
        setTitle('');
      }

      await refreshTasks();

      console.log('Xóa công việc thành công!');
    } catch (error) {
      console.log('Lỗi xóa công việc:', error);
      Alert.alert('Lỗi', 'Không thể xóa công việc!');
    }
  };

  if (Platform.OS === 'web') {
    if (window.confirm('Bạn có chắc chắn muốn xóa công việc này?')) {
      await confirmDelete();
    }
    return;
  }

  Alert.alert(
    'Xác nhận xóa',
    'Bạn có chắc chắn muốn xóa công việc này?',
    [
      {
        text: 'Hủy',
        style: 'cancel',
      },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: confirmDelete,
      },
    ]
  );
};


  const handleToggle = async (task) => {
    try {
      await updateTask(
        task.id,
        task.title,
        !task.completed
      );

      await refreshTasks();
    } catch (err) {
      Alert.alert('Lỗi', 'Không thể cập nhật trạng thái.');
    }
  };

  const cancelEdit = () => {
    setTitle('');
    setEditingId(null);
  };

  if (!ready) {
    return (
      <View style={styles.center}>
        {error ? (
          <>
            <Text style={styles.error}>{error}</Text>

            <Pressable
              style={styles.button}
              onPress={startApp}
            >
              <Text style={styles.buttonText}>
                Thử lại
              </Text>
            </Pressable>
          </>
        ) : (
          <>
            <ActivityIndicator size="large" />
            <Text>Đang khởi tạo SQLite...</Text>
          </>
        )}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Text style={styles.header}>
        QUẢN LÝ CÔNG VIỆC
      </Text>

      <Text style={styles.subtitle}>
        Ứng dụng lưu trữ công việc bằng SQLite
      </Text>

      <Text style={styles.label}>
        Tên công việc
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập công việc..."
        value={title}
        onChangeText={setTitle}
        maxLength={200}
      />

      <View style={styles.buttonRow}>
        <Pressable
          style={styles.button}
          onPress={handleSave}
        >
          <Text style={styles.buttonText}>
            {editingId !== null ? 'Lưu sửa' : 'Thêm công việc'}
          </Text>
        </Pressable>

        {editingId !== null && (
          <Pressable
            style={styles.cancelButton}
            onPress={cancelEdit}
          >
            <Text style={styles.buttonText}>
              Hủy
            </Text>
          </Pressable>
        )}
      </View>

      <Text style={styles.label}>
        Tìm kiếm công việc
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập từ khóa tìm kiếm..."
        value={keyword}
        onChangeText={(value) => {
          setKeyword(value);
          refreshTasks(value);
        }}
      />

      <View style={styles.listHeader}>
        <Text style={styles.listTitle}>
          Danh sách công việc
        </Text>

        <Text style={styles.count}>
          {tasks.length} công việc
        </Text>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
  <TaskRow
    tasks={item}
    onToggle={() => handleToggle(item)}
    onEdit={() => handleEdit(item)}
    onDelete={() => handleDelete(item.id)}
  />
)}
        ListEmptyComponent={
          <Text style={styles.empty}>
            {keyword
              ? 'Không tìm thấy công việc.'
              : 'Chưa có công việc nào.'}
          </Text>
        }
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F7',
    padding: 20,
    paddingTop: 55
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  header: {
    fontSize: 23,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1976D2'
  },
  subtitle: {
    textAlign: 'center',
    color: '#777777',
    marginTop: 8,
    marginBottom: 25
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 8,
    marginTop: 12
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    padding: 12,
    fontSize: 15
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12
  },
  button: {
    backgroundColor: '#1976D2',
    padding: 13,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1
  },
  cancelButton: {
    backgroundColor: '#777777',
    padding: 13,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center'
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25,
    marginBottom: 12
  },
  listTitle: {
    fontSize: 17,
    fontWeight: 'bold'
  },
  count: {
    color: '#666666'
  },
  list: {
    paddingBottom: 30,
    flexGrow: 1
  },
  empty: {
    textAlign: 'center',
    color: '#888888',
    marginTop: 35
  },
  error: {
    color: '#D32F2F',
    textAlign: 'center',
    marginBottom: 15
  }
});