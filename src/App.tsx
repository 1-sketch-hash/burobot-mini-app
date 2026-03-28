import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from '@/hooks/useApp';
import { Layout } from '@/components/Layout';
import { Home } from '@/pages/Home';
import { Categories } from '@/pages/Categories';
import { Chat } from '@/pages/Chat';
import { More } from '@/pages/More';

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/chat/:type" element={<Chat />} />
            <Route path="/chat/topic/:topicId" element={<Chat />} />
            <Route path="/more" element={<More />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </HashRouter>
    </AppProvider>
  );
}
