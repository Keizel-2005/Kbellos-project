import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';

function DashboardLayout({ children }) {

  return (
    <div className="kb-dashboard-layout">

      <Sidebar />


      <div className="kb-dashboard-area">


        <Topbar />


        <main className="kb-dashboard-main">

          <div className="kb-dashboard-content">

            {children}

          </div>

        </main>

      </div>

    </div>
  );
}

export default DashboardLayout;