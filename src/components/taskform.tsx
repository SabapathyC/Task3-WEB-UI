import React from 'react';
import { Form, Input, Button, message } from 'antd';
import { createOrUpdateTask } from '../api';
import { Task } from '../types';

export const TaskForm: React.FC = () => {
  const [form] = Form.useForm();

  const onFinish = async (values: Task) => {
    try {
      await createOrUpdateTask(values);
      message.success('Task saved successfully');
      form.resetFields();
    } catch {
      message.error('Failed to save task');
    }
  };

  return (
    <Form form={form} onFinish={onFinish} layout="vertical" style={{ marginBottom: 32 }}>
      <Form.Item name="id" label="Task ID" rules={[{ required: true }]}>
        <Input />
      </Form.Item>
      <Form.Item name="name" label="Task Name" rules={[{ required: true }]}>
        <Input />
      </Form.Item>
      <Form.Item name="owner" label="Owner" rules={[{ required: true }]}>
        <Input />
      </Form.Item>
      <Form.Item name="command" label="Command" rules={[{ required: true }]}>
        <Input />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit">Save Task</Button>
      </Form.Item>
    </Form>
  );
};
