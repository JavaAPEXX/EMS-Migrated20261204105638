import React from 'react';


interface LayoutTemplateComponentData {
    userObj?: { id?: any; name?: string; role?: string; email?: string; [key: string]: any } | null;
    param?: Record<string, string>;
    _csrf?: { parameterName?: string; token?: string; headerName?: string };
    [key: string]: any;
}


type LayoutTemplateComponentProps = {
    data?: LayoutTemplateComponentData;
};



export const LayoutTemplateComponent: React.FC<LayoutTemplateComponentProps> = ({ data = {} }) => {


    const _csrf = (data?._csrf || {
        parameterName: '_csrf',
        token: (typeof document !== 'undefined' ? document.querySelector('meta[name="_csrf"]')?.getAttribute('content') : '') || ''
    });
    const { authBean } = data;


    return (

        <>

<div className="app-container">
                
                <aside className="sidebar">
                    <div className="sidebar-header">
                        <i className="fa-solid fa-users-gear"></i> EMS Admin
                    </div>
                    <ul className="sidebar-nav">
                        <li><a href="/"><i className="fa-solid fa-chart-line"></i> Dashboard</a></li>
                        <li><a href="/resourcesemployees"><i className="fa-solid fa-user-group"></i> Employees</a></li>
                        <li><a href="/resourcesattendance"><i className="fa-solid fa-calendar-check"></i> Attendance</a></li>
                        <li><a href="/resourcesleaves"><i className="fa-solid fa-plane-departure"></i> Leaves</a></li>
                        <li><a href="/resourcessalary"><i className="fa-solid fa-money-bill-wave"></i> Salary</a></li>
                    </ul>
                </aside>
        
                
                <div className="main-wrapper">
                    
                    <header className="navbar">
                        <div className="navbar-brand">
                            Employee Management System (JSF)
                        </div>
                        <div className="navbar-user">
                            <span><i className="fa-regular fa-user"></i> Logged in as: <strong>{authBean?.username}</strong></span>
                            <form style={{ display: 'inline' }}>
                                <button type="submit">Logout</button>
                            </form>
                        </div>
                    </header>
        
                    
                    <main className="content-area">
                        <div>
                            
                        </div>
                    </main>
                </div>
            </div>

        </>

    );

};



export default LayoutTemplateComponent;
