import React, { useState, useEffect } from 'react';


interface ResourcesEmployeesComponentData {
    userObj?: { id?: any; name?: string; role?: string; email?: string; [key: string]: any } | null;
    param?: Record<string, string>;
    _csrf?: { parameterName?: string; token?: string; headerName?: string };
    employeeBean?: any;
    "employeeBean.employees"?: any[];
    [key: string]: any;
}


type ResourcesEmployeesComponentProps = {

    data?: ResourcesEmployeesComponentData;

    onSubmit?: (formData: Record<string, any>) => void | Promise<void>;

};



export const ResourcesEmployeesComponent: React.FC<ResourcesEmployeesComponentProps> = ({ data = {}, onSubmit }) => {

    const [formData, setFormData] = useState<Record<string, any>>({
        'searchName': '',
        'firstName': '',
        'lastName': '',
        'email': '',
        'dept': '',
        'desig': '',
        'phone': '',
    });

    const [backendActionNotice, setBackendActionNotice] = useState("");

    const [isSubmitting, setIsSubmitting] = useState(false);

    const [submitError, setSubmitError] = useState<string | null>(null);

    const [submitSuccess, setSubmitSuccess] = useState<string | boolean>(false);

    useEffect(() => {
        if (data) {
            setFormData(prev => ({
                ...prev,
                'dept': data?.['dept'] ?? prev['dept'] ?? '',
                'desig': data?.['desig'] ?? prev['desig'] ?? '',
                'email': data?.['email'] ?? prev['email'] ?? '',
                'firstName': data?.['firstName'] ?? prev['firstName'] ?? '',
                'lastName': data?.['lastName'] ?? prev['lastName'] ?? '',
                'phone': data?.['phone'] ?? prev['phone'] ?? '',
                'searchName': data?.['searchName'] ?? prev['searchName'] ?? '',
            }));
        }
    }, [data]);



    const _csrf = (data?._csrf || {
        parameterName: '_csrf',
        token: (typeof document !== 'undefined' ? document.querySelector('meta[name="_csrf"]')?.getAttribute('content') : '') || ''
    });
    const { employeeBean } = data;
const registerTimer = (_type: 'timeout' | 'interval' | string, id: any) => id;
    const registerListener = (target: any, type: string, listener: any, options?: any) => { target?.addEventListener?.(type, listener, options); return listener; };


    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {

        const { name, value } = e.target;

        if (name) setFormData((prev) => ({ ...prev, [name]: value }));

    };



    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {

        e.preventDefault();
        if (onSubmit) {
            await onSubmit(formData);
            return;
        }
        setIsSubmitting(true);
        setSubmitError(null);
        try {
            const targetUrl = '/api/employees';
            const headers: Record<string, string> = {};
            if (_csrf?.token) {
                headers['X-CSRF-TOKEN'] = _csrf.token;
            }
            let bodyPayload: any;
            if (targetUrl.includes('/login') || targetUrl.includes('/register')) {
                const searchParams = new URLSearchParams();
                for (const [k, v] of Object.entries(formData)) {
                    if (v !== undefined && v !== null) searchParams.append(k, String(v));
                }
                bodyPayload = searchParams.toString();
                headers['Content-Type'] = 'application/x-www-form-urlencoded';
            } else {
                bodyPayload = JSON.stringify(formData);
                headers['Content-Type'] = 'application/json';
            }
            const res = await fetch(targetUrl, {
                method: 'POST',
                headers,
                body: bodyPayload,
            });
            if (res.ok) {
                const resData = await res.json().catch(() => null);
                const apiSuccessMsg = resData?.message || 'Form submitted successfully.';
                setSubmitSuccess(apiSuccessMsg);
                const targetRedirect = resData?.redirect || resData?.redirectUrl || resData?.targetUrl || resData?.location || '/dashboard';
                if (targetRedirect && typeof window !== 'undefined') {
                    registerTimer('timeout', window.setTimeout(() => {
                        if (typeof (window as any).__apexPreviewNavigate === 'function') { (window as any).__apexPreviewNavigate(targetRedirect); return; }
                        if (window.parent && window.parent !== window) { try { window.parent.postMessage({ type: 'APEX_PREVIEW_NAVIGATED', path: targetRedirect }, '*'); } catch (e) {} return; }
                        window.location.href = targetRedirect;
                    }, 1000));
                    return;
                }
            } else if (res.status === 401 || res.status === 403) {
                setSubmitError("Authentication required: please sign in to complete this action.");
            } else {
                setSubmitError(`Request failed with status ${res.status}`);
            }
        } catch (err: any) {
            setSubmitError(err?.message || 'Submission failed');
        } finally {
            setIsSubmitting(false);
        }

    };



    const handleBackendAction = async (

        e: React.MouseEvent<HTMLElement>,

        action: string = "",

    ) => {

        e.preventDefault();

        if (onSubmit) {

            await onSubmit(formData);

            return;

        }

        setBackendActionNotice(

            action

                ? `The original backend action '${action}' has not been migrated to an API endpoint, so the action was not sent.`

                : "This form's original backend action has not been connected to a migrated API endpoint, so the form was not submitted.",

        );

    };



    return (

        <>

        {backendActionNotice && (<>
            <div className="alert alert-warning" role="alert" data-apex-backend-action="unmigrated">
                {backendActionNotice}
            </div>
        </>)}
        {submitSuccess && (<>
            <div className="alert alert-success" role="alert">{typeof submitSuccess === "string" ? submitSuccess : "Form submitted successfully."}</div>
        </>)}
        {submitError && (<>
            <div className="alert alert-danger" role="alert" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span>{submitError}</span>
                {submitError.includes("Authentication required") && (
                    <a href="/login" className="btn btn-sm btn-outline-danger" style={{ marginLeft: 12, textDecoration: "none", fontWeight: 600 }}>Go to Login</a>
                )}
                {(submitError.includes("already exists") || submitError.includes("Registration failed")) && (
                    <a href="/login" className="btn btn-sm btn-outline-danger" style={{ marginLeft: 12, textDecoration: "none", fontWeight: 600 }}>Sign In</a>
                )}
            </div>
        </>)}

Employees - Employee Management System
        
            
                <form onSubmit={handleSubmit} id="employeeForm">
                    <div className="page-header">
                        <h1 className="page-title">Employee Directory</h1>
                        <button type="submit">Add Employee</button>
                    </div>
        
                    
                    <div className="card" style={{ padding: '15px', marginBottom: '20px' }}>
                        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                            <input onChange={handleInputChange} type="text" name="searchName" defaultValue={employeeBean?.searchName} placeholder="Search employee by name..." style={{ width: '300px' }} />
                            <button type="submit">Search</button>
                            <button type="submit">Reset</button>
                        </div>
                    </div>
        
                    
                    <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
                        <div className="modern-table-wrapper"><table id="employeeTable"><tbody>
        {employeeBean?.employees && employeeBean?.employees?.length > 0 && employeeBean?.employees.map((emp: any, index: number) => (
        <tr key={index}><td>{emp?.employeeId}</td> <td>{emp?.firstName} {emp?.lastName}</td> <td>{emp?.email}</td> <td>{emp?.department}</td> <td>{emp?.designation}</td> <td><span className={emp?.status === 'ACTIVE' ? 'badge-active' : 'badge-absent'}> {emp?.status} </span></td> <td><button type="submit">Submit</button> <button type="submit">Submit</button></td></tr>
        ))}
        </tbody></table></div>
                    </div>
        
                    <div>
                        <button type="submit">No</button>
                        <button type="submit">Yes</button>
                    </div>
                </form>
        
                
                <form onSubmit={handleSubmit} id="dialogForm">
                    {true && (<><div className="modal-overlay"><div className="modal-dialog"><div className="modal-header"><h5>{employeeBean?.currentEmployee?.id === null ? 'Add New Employee' : 'Edit Employee'}</h5></div><div className="modal-body">
                        <div className="ui-fluid" style={{ marginTop: '10px' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                                <div className="p-field">
                                    <label htmlFor="firstName">First Name</label>
                                    <input onChange={handleInputChange} type="text" name="firstName" id="firstName" defaultValue={employeeBean?.currentEmployee?.firstName} required="true" />
                                </div>
                                <div className="p-field">
                                    <label htmlFor="lastName">Last Name</label>
                                    <input onChange={handleInputChange} type="text" name="lastName" id="lastName" defaultValue={employeeBean?.currentEmployee?.lastName} required="true" />
                                </div>
                            </div>
        
                            <div style={{ marginTop: '15px' }} className="p-field">
                                <label htmlFor="email">Email Address</label>
                                <input onChange={handleInputChange} type="text" name="email" id="email" defaultValue={employeeBean?.currentEmployee?.email} required="true" />
                            </div>
        
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '15px' }}>
                                <div className="p-field">
                                    <label htmlFor="dept">Department</label>
                                    <input onChange={handleInputChange} type="text" name="dept" id="dept" defaultValue={employeeBean?.currentEmployee?.department} required="true" />
                                </div>
                                <div className="p-field">
                                    <label htmlFor="desig">Designation</label>
                                    <input onChange={handleInputChange} type="text" name="desig" id="desig" defaultValue={employeeBean?.currentEmployee?.designation} required="true" />
                                </div>
                            </div>
        
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '15px' }}>
                                <div className="p-field">
                                    <label htmlFor="phone">Phone Number</label>
                                    <input onChange={handleInputChange} type="text" name="phone" id="phone" defaultValue={employeeBean?.currentEmployee?.phoneNumber} />
                                </div>
                                <div className="p-field">
                                    <label htmlFor="status">Status</label>
                                    <select onChange={handleInputChange} name="status" id="status" defaultValue={employeeBean?.currentEmployee?.status}>
                                        <option value="ACTIVE">ACTIVE</option>
                                        <option value="INACTIVE">INACTIVE</option>
                                    </select>
                                </div>
                            </div>
                        </div>
        
                        <strong>
                            <button type="submit">Cancel</button>
                            <button type="submit">Save</button>
                        </strong>
                    </div></div></div></>)}
                </form>

        </>

    );

};



export default ResourcesEmployeesComponent;
