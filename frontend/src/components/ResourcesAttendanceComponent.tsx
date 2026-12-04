import React, { useState, useEffect } from 'react';


interface ResourcesAttendanceComponentData {
    userObj?: { id?: any; name?: string; role?: string; email?: string; [key: string]: any } | null;
    param?: Record<string, string>;
    _csrf?: { parameterName?: string; token?: string; headerName?: string };
    attendanceBean?: any;
    "attendanceBean.attendances"?: any[];
    [key: string]: any;
}


type ResourcesAttendanceComponentProps = {

    data?: ResourcesAttendanceComponentData;

    onSubmit?: (formData: Record<string, any>) => void | Promise<void>;

};



export const ResourcesAttendanceComponent: React.FC<ResourcesAttendanceComponentProps> = ({ data = {}, onSubmit }) => {

    const [formData, setFormData] = useState<Record<string, any>>({
        'attRemarks': '',
    });

    const [backendActionNotice, setBackendActionNotice] = useState("");

    const [isSubmitting, setIsSubmitting] = useState(false);

    const [submitError, setSubmitError] = useState<string | null>(null);

    const [submitSuccess, setSubmitSuccess] = useState<string | boolean>(false);

    useEffect(() => {
        if (data) {
            setFormData(prev => ({
                ...prev,
                'attRemarks': data?.['attRemarks'] ?? prev['attRemarks'] ?? '',
            }));
        }
    }, [data]);



    const _csrf = (data?._csrf || {
        parameterName: '_csrf',
        token: (typeof document !== 'undefined' ? document.querySelector('meta[name="_csrf"]')?.getAttribute('content') : '') || ''
    });
    const { attendanceBean } = data;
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
            const targetUrl = '/api/attendance';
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

Attendance - Employee Management System
        
            
                <form onSubmit={handleSubmit} id="attendanceForm">
                    <div className="page-header">
                        <h1 className="page-title">Attendance Log</h1>
                        <button type="submit">Mark Attendance</button>
                    </div>
        
                    
                    <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
                        <div className="modern-table-wrapper"><table id="attendanceTable"><tbody>
        {attendanceBean?.attendances && attendanceBean?.attendances?.length > 0 && attendanceBean?.attendances.map((att: any, index: number) => (
        <tr key={index}><td>{att?.attendanceDate}</td> <td>{att?.employeeName != null ? att?.employeeName : ('Employee #' + att?.employeeId)}</td> <td><span className={att?.status === 'PRESENT' ? 'badge-present' : (att?.status === 'LATE' ? 'badge-pending' : 'badge-absent')}> {att?.status} </span></td> <td>{att?.checkInTime != null ? att?.checkInTime : '-'}</td> <td>{att?.checkOutTime != null ? att?.checkOutTime : '-'}</td> <td>{att?.remarks}</td></tr>
        ))}
        </tbody></table></div>
                    </div>
                </form>
        
                
                <form onSubmit={handleSubmit} id="attendanceDialogForm">
                    {true && (<><div className="modal-overlay"><div className="modal-dialog"><div className="modal-header"><h5>Mark Attendance</h5></div><div className="modal-body">
                        <div className="ui-fluid" style={{ marginTop: '10px' }}>
                            <div className="p-field" style={{ marginBottom: '15px' }}>
                                <label htmlFor="attEmployee">Select Employee</label>
                                <select onChange={handleInputChange} name="attEmployee" id="attEmployee" defaultValue={attendanceBean?.newAttendance?.employeeId} required="true">
                                    <option value="">-- Select Employee --</option>
                                    
                                </select>
                            </div>
        
                            <div className="p-field" style={{ marginBottom: '15px' }}>
                                <label htmlFor="attStatus">Attendance Status</label>
                                <select onChange={handleInputChange} name="attStatus" id="attStatus" defaultValue={attendanceBean?.newAttendance?.status} required="true">
                                    <option value="PRESENT">PRESENT</option>
                                    <option value="ABSENT">ABSENT</option>
                                    <option value="LATE">LATE</option>
                                    <option value="HALF_DAY">HALF_DAY</option>
                                </select>
                            </div>
        
                            <div className="p-field" style={{ marginBottom: '15px' }}>
                                <label htmlFor="attRemarks">Remarks</label>
                                <input onChange={handleInputChange} type="text" name="attRemarks" id="attRemarks" defaultValue={attendanceBean?.newAttendance?.remarks} placeholder="e.g. On-time, client visit" />
                            </div>
                        </div>
        
                        <strong>
                            <button type="submit">Cancel</button>
                            <button type="submit">Submit Attendance</button>
                        </strong>
                    </div></div></div></>)}
                </form>

        </>

    );

};



export default ResourcesAttendanceComponent;
