import { Link } from 'react-router-dom';

export default function UserDashboard() {
  return (
    <div className="p-6 text-center">
      <h2 className="text-2xl font-bold mb-4">User Dashboard</h2>
      <Link to="/chatbot" className="bg-blue-500 text-white px-4 py-2 rounded mr-4">Lodge Complaint</Link>
      <Link to="/track" className="bg-green-500 text-white px-4 py-2 rounded">Track Complaint</Link>
    </div>
  );
}
