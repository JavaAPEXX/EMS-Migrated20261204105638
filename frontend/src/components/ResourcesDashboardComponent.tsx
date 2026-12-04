import React from 'react';


interface ResourcesDashboardComponentData {
    userObj?: { id?: any; name?: string; role?: string; email?: string; [key: string]: any } | null;
    param?: Record<string, string>;
    _csrf?: { parameterName?: string; token?: string; headerName?: string };
    [key: string]: any;
}


type ResourcesDashboardComponentProps = {
    data?: ResourcesDashboardComponentData;
};



export const ResourcesDashboardComponent: React.FC<ResourcesDashboardComponentProps> = ({ data = {} }) => {


    const _csrf = (data?._csrf || {
        parameterName: '_csrf',
        token: (typeof document !== 'undefined' ? document.querySelector('meta[name="_csrf"]')?.getAttribute('content') : '') || ''
    });
    const { dashboardBean } = data;


    return (

        <>

Dashboard - Employee Management System
        
            
                
        
                <div className="page-header">
                    <h1 className="page-title">Dashboard Overview</h1>
                </div>
        
                <div className="dashboard-grid">
                    <div className="stat-card">
                        <div className="stat-icon users">
                            <i className="fa-solid fa-users"></i>
                        </div>
                        <div className="stat-info">
                            <h3>Active Employees</h3>
                            <div className="value">{dashboardBean?.activeEmployeesCount}</div>
                        </div>
                    </div>
        
                    <div className="stat-card">
                        <div className="stat-icon money">
                            <i className="fa-solid fa-wallet"></i>
                        </div>
                        <div className="stat-info">
                            <h3>Total Paid Salaries</h3>
                            <div className="value">${dashboardBean?.totalPaidSalaries}</div>
                        </div>
                    </div>
        
                    <div className="stat-card">
                        <div className="stat-icon pending">
                            <i className="fa-solid fa-clock-rotate-left"></i>
                        </div>
                        <div className="stat-info">
                            <h3>Pending Salaries</h3>
                            <div className="value">{dashboardBean?.pendingSalariesCount}</div>
                        </div>
                    </div>
                </div>
        
                <div className="card">
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '15px', color: '#2c3e50' }}>Quick Navigation</h2>
                    <div className="quick-actions">
                        
                        
                        
                        
                    </div>
                </div>

        </>

    );

};



export default ResourcesDashboardComponent;
