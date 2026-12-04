import React from 'react';


interface ResourcesSalaryComponentData {
    userObj?: { id?: any; name?: string; role?: string; email?: string; [key: string]: any } | null;
    param?: Record<string, string>;
    _csrf?: { parameterName?: string; token?: string; headerName?: string };
    salaryBean?: any;
    "salaryBean.salaries"?: any[];
    [key: string]: any;
}


type ResourcesSalaryComponentProps = {
    data?: ResourcesSalaryComponentData;
};



export const ResourcesSalaryComponent: React.FC<ResourcesSalaryComponentProps> = ({ data = {} }) => {


    const _csrf = (data?._csrf || {
        parameterName: '_csrf',
        token: (typeof document !== 'undefined' ? document.querySelector('meta[name="_csrf"]')?.getAttribute('content') : '') || ''
    });
    const { Paid, salaryBean } = data;


    return (

        <>

Salary - Employee Management System
        
            
                <form id="salaryForm">
                    <div className="page-header">
                        <h1 className="page-title">Salary &amp; Payroll Management</h1>
                        <button type="submit">Add Salary Record</button>
                    </div>
        
                    
                    <div className="card" style={{ padding: '15px', marginBottom: '20px' }}>
                        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                            <span style={{ fontWeight: '600', color: '#2c3e50', marginRight: '5px' }}>Filter by Status:</span>
                            <div>
                                <option value="ALL">All</option>
                                <option value="PENDING">Pending</option>
                                <option value="PAID">Paid</option>
                                
                            </div>
                        </div>
                    </div>
        
                    
                    <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
                        <div className="modern-table-wrapper"><table id="salaryTable"><tbody>
        {salaryBean?.salaries && salaryBean?.salaries?.length > 0 && salaryBean?.salaries.map((sal: any, index: number) => (
        <tr key={index}><td>{sal?.employeeName != null ? sal?.employeeName : ('Employee #' + sal?.employeeId)}</td> <td>{sal?.salaryMonth} / {sal?.salaryYear}</td> <td>${sal?.baseSalary}</td> <td>${sal?.netSalary}</td> <td><span className={sal?.paymentStatus === 'PAID' ? 'badge-paid' : 'badge-pending'}> {sal?.paymentStatus} </span></td> <td>{sal?.paymentDate != null ? sal?.paymentDate : '-'}</td> <td>{sal?.paymentStatus === 'PENDING' && (<><button type="submit">Process Payment</button></>)} Paid</td></tr>
        ))}
        </tbody></table></div>
                    </div>
                </form>
        
                
                <form id="salaryDialogForm">
                    {true && (<><div className="modal-overlay"><div className="modal-dialog"><div className="modal-header"><h5>Add Salary Record</h5></div><div className="modal-body">
                        <div className="ui-fluid" style={{ marginTop: '10px' }}>
                            <div className="p-field" style={{ marginBottom: '15px' }}>
                                <label htmlFor="salEmp">Select Employee</label>
                                <select name="salEmp" id="salEmp" defaultValue={salaryBean?.newSalary?.employeeId} required="true">
                                    <option value="">-- Select Employee --</option>
                                    
                                </select>
                            </div>
        
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
                                <div className="p-field">
                                    <label htmlFor="salMonth">Month (1 - 12)</label>
                                    <input type="number" name="salMonth" id="salMonth" defaultValue={salaryBean?.newSalary?.salaryMonth} minValue="1" maxValue="12" decimalPlaces="0" required="true" />
                                </div>
                                <div className="p-field">
                                    <label htmlFor="salYear">Year</label>
                                    <input type="number" name="salYear" id="salYear" defaultValue={salaryBean?.newSalary?.salaryYear} decimalPlaces="0" required="true" />
                                </div>
                            </div>
        
                            <div className="p-field" style={{ marginBottom: '15px' }}>
                                <label htmlFor="baseSal">Base Salary ($)</label>
                                <input type="number" name="baseSal" id="baseSal" defaultValue={salaryBean?.newSalary?.baseSalary} decimalPlaces="2" required="true" />
                            </div>
                        </div>
        
                        <strong>
                            <button type="submit">Cancel</button>
                            <button type="submit">Save Salary</button>
                        </strong>
                    </div></div></div></>)}
                </form>

        </>

    );

};



export default ResourcesSalaryComponent;
