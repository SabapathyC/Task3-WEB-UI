import React from 'react';
import { TaskForm } from './components/TaskForm';
import { TaskTable } from './components/TaskTable';
import { Layout, Typography } from 'antd';

const { Header, Content } = Layout;
const { Title } = Typography;

function App() {
  return (
    <Layout style={{ padding: 24 }}>
      <Header style={{ background: '#fff', marginBottom: 24 }}>
        <Title level={2}>Task Manager</Title>
      </Header>
      <Content>
        <TaskForm />
        <TaskTable />
      </Content>
    </Layout>
  );
}

export default App;
