import React, { useEffect, useState } from 'react';
import { Table, Button, Input, Modal, message } from 'antd';
import { Task } from '../types';
import { getTasks, deleteTask, runTask, searchTasks } from '../api';

const { Search } = Input;

export const TaskTable: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await getTasks();
      setTasks(res.data);
    } catch (err) {
      message.error('Failed to load tasks');
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    await deleteTask(id);
    message.success('Task deleted');
    fetchTasks();
  };

  const handleRun = async (id: string) => {
    const res = await runTask(id);
    message.success(`Output: ${res.data.output}`);
    fetchTasks();
  };

  const handleSearch = async (value: string) => {
    if (!value) return fetchTasks();
    const res = await searchTasks(value);
    setTasks(res.data);
  };

  useEffect(() => { fetchTasks(); }, []);

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Owner', dataIndex: 'owner', key: 'owner' },
    { title: 'Command', dataIndex: 'command', key: 'command' },
    {
      title: 'Actions', key: 'actions', render: (_: any, record: Task) => (
        <>
          <Button type="link" onClick={() => handleRun(record.id)}>Run</Button>
          <Button type="link" danger onClick={() => handleDelete(record.id)}>Delete</Button>
        </>
      )
    }
  ];

  return (
    <div>
      <Search placeholder="Search by name" onSearch={handleSearch} style={{ marginBottom: 16, width: 300 }} />
      <Table columns={columns} dataSource={tasks} rowKey="id" loading={loading} />
    </div>
  );
};
