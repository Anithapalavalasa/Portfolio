import { getSession } from '@/lib/apiAuth';
import AdminDashboard from '@/components/AdminDashboard';
import AdminLogin from '@/components/AdminLogin';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const session = await getSession();

  // If the user has a valid admin session, show the dashboard
  if (session && session.role === 'admin') {
    return <AdminDashboard />;
  }

  // Otherwise, show the secure login screen
  return <AdminLogin />;
}
