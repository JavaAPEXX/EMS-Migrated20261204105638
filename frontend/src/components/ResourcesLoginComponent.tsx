import React, { useState, useEffect } from 'react';


interface ResourcesLoginComponentData {
    userObj?: { id?: any; name?: string; role?: string; email?: string; [key: string]: any } | null;
    param?: Record<string, string>;
    _csrf?: { parameterName?: string; token?: string; headerName?: string };
    [key: string]: any;
}


type ResourcesLoginComponentProps = {

    data?: ResourcesLoginComponentData;

    onSubmit?: (formData: Record<string, any>) => void | Promise<void>;

};



export const ResourcesLoginComponent: React.FC<ResourcesLoginComponentProps> = ({ data = {}, onSubmit }) => {

    const [formData, setFormData] = useState<Record<string, any>>({
        'username': '',
    });

    const [backendActionNotice, setBackendActionNotice] = useState("");

    const [isSubmitting, setIsSubmitting] = useState(false);

    const [submitError, setSubmitError] = useState<string | null>(null);

    const [submitSuccess, setSubmitSuccess] = useState<string | boolean>(false);

    useEffect(() => {
        if (data) {
            setFormData(prev => ({
                ...prev,
                'username': data?.['username'] ?? prev['username'] ?? '',
            }));
        }
    }, [data]);



    const _csrf = (data?._csrf || {
        parameterName: '_csrf',
        token: (typeof document !== 'undefined' ? document.querySelector('meta[name="_csrf"]')?.getAttribute('content') : '') || ''
    });
    const { authBean } = data;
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
            const targetUrl = '/login';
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
                setSubmitSuccess(true);
                try {
                    const resData = await res.json();
                    if (resData?.redirect) {
                        if (typeof (window as any).__apexPreviewNavigate === 'function') { (window as any).__apexPreviewNavigate(resData.redirect); return; }
                        if (window.parent && window.parent !== window) { try { window.parent.postMessage({ type: 'APEX_PREVIEW_NAVIGATED', path: resData.redirect }, '*'); } catch (e) {} return; }
                        window.location.href = resData.redirect;
                        return;
                    }
                } catch (e) {}
                registerTimer('timeout', window.setTimeout(() => {
                    if (typeof (window as any).__apexPreviewNavigate === 'function') { (window as any).__apexPreviewNavigate('/dashboard'); return; }
                    if (window.parent && window.parent !== window) { try { window.parent.postMessage({ type: 'APEX_PREVIEW_NAVIGATED', path: '/dashboard' }, '*'); } catch (e) {} return; }
                    window.location.href = "/dashboard";
                }, 600));
            } else if (res.status === 401 || res.status === 403) {
                setSubmitError("Invalid User ID / Email or Password. Please check your credentials and try again.");
            } else {
                setSubmitError(`Sign in failed with status ${res.status}`);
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

                : "This form's original JSF action '#{authBean.login}' has not been migrated to a backend endpoint, so the form was not submitted.",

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

<div className="login-card">
                <div className="login-header">
                    <h1 className="login-title">EMS Login</h1>
                    <p className="login-subtitle">Sign in to manage employees &amp; payroll</p>
                </div>
        
                <div className="credentials-hint">
                    <strong>Demo Credentials:</strong><br />
                    Username: <code>EMS</code> | Password: <code>EMS</code>
                </div>
        
                <form onSubmit={handleSubmit} id="loginForm">
                    <div>
                        
                    </div>
        
                    <div className="form-field">
                        <label htmlFor="username">Username</label>
                        <input onChange={handleInputChange} type="text" name="username" id="username" defaultValue={authBean?.username} required="true" placeholder="Enter username" />
                    </div>
        
                    <div className="form-field">
                        <label htmlFor="password">Password</label>
                        <input onChange={handleInputChange} type="password" name="password" id="password" defaultValue={authBean?.password} required="true" placeholder="Enter password" />
                    </div>
        
                    <button type="submit">Sign In</button>
                </form>
            </div>

        </>

    );

};



export default ResourcesLoginComponent;
