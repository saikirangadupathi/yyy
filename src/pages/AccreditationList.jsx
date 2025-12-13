import React from 'react'
import { Link } from 'react-router-dom'
import './accreditation-list.css'

const sampleAccreditations = [
  {
    applicationNo: 'H/2022/N00071',
    referenceId: 'HCO-05/2022/02321',
    organisation: 'Sai Hospitals',
    state: 'Andhra Pradesh',
    assessmentCategory: 'Surveillance Assessment',
    assessmentType: 'Physical Assessment',
    assessmentDate: '29/11/2025 - 30/11/2025',
    stage: 'QA NC Response 1',
    capacity: 'Principal Assessor'
  },
  {
    applicationNo: 'H/2023/N00311',
    referenceId: 'HCO-05/2023/02598',
    organisation: 'Nks Hospital (A Unit Of Bram Healthcare Pvt Ltd)',
    state: 'Delhi',
    assessmentCategory: 'Surveillance Assessment',
    assessmentType: 'Physical Assessment',
    assessmentDate: '27/09/2025 - 28/09/2025',
    stage: 'AC Allocated',
    capacity: 'Principal Assessor'
  },
  {
    applicationNo: 'H/2025/RA03459',
    referenceId: 'H-2008-0079',
    organisation: 'Fortis Hospitals Ltd',
    state: 'Maharashtra',
    assessmentCategory: 'Re-Assessment',
    assessmentType: 'Physical Assessment',
    assessmentDate: '06/09/2025 - 07/09/2025',
    stage: 'Accredited',
    capacity: 'Principal Assessor'
  }
]

export default function AccreditationList(){
  function createCsv(rows){
    const cols = ['applicationNo','referenceId','organisation','state','assessmentCategory','assessmentType','assessmentDate','stage','capacity']
    const header = ['Application No','Reference ID','Organisation Name','State','Assessment Category','Assessment Type','Assessment Date','Stage','Capacity']
    const lines = [header.join(',')]
    for(const r of rows){
      const vals = cols.map(c => `"${String(r[c]||'').replace(/"/g,'""')}"`)
      lines.push(vals.join(','))
    }
    return lines.join('\n')
  }

  function exportCsv(){
    const csv = createCsv(sampleAccreditations)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `accreditation-list.csv`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  function onPrint(){
    window.print()
  }

  return (
    <div className="accred-list-root">
      <div className="accred-card">
        <div className="accred-toolbar">
          <div>
            <h2>Accreditation List</h2>
            <div className="accred-small">Applications and assessments</div>
          </div>

          <div className="accred-actions">
            <div className="accred-search" role="search">
              <span className="material-symbols-outlined">search</span>
              <input placeholder="Search application, organisation or state" />
            </div>
            <button title="Export CSV" onClick={exportCsv}>
              <span className="material-symbols-outlined btn-icon">download</span>
              Export
            </button>
            <button title="Print" onClick={onPrint}>
              <span className="material-symbols-outlined btn-icon">print</span>
              Print
            </button>
          </div>
        </div>

        {/* Desktop table view */}
        <div className="accred-table-wrap">
          <table className="accred-table" aria-label="Accreditation list">
            <thead>
              <tr>
                <th>Application No</th>
                <th>Reference ID</th>
                <th>Organisation Name</th>
                <th>State</th>
                <th>Assessment Category</th>
                <th>Assessment Type</th>
                <th>Assessment Date</th>
                <th>Stage</th>
                <th>Capacity</th>
                <th>View</th>
              </tr>
            </thead>
            <tbody>
              {sampleAccreditations.map((r, i)=> (
                <tr key={i}>
                  <td className="font-semibold">{r.applicationNo}</td>
                  <td>{r.referenceId}</td>
                  <td>{r.organisation}</td>
                  <td>{r.state}</td>
                  <td>{r.assessmentCategory}</td>
                  <td>{r.assessmentType}</td>
                  <td>{r.assessmentDate}</td>
                  <td><span className="accred-badge">{r.stage}</span></td>
                  <td>{r.capacity}</td>
                  <td>
                    <Link 
                      to={`/accreditation/accreditation-list/view/${encodeURIComponent(r.applicationNo)}`} 
                      className="view-btn"
                      title="View details"
                    >
                      <span className="material-symbols-outlined">visibility</span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile card view */}
        <div className="accred-cards">
          {sampleAccreditations.map((r, i)=> (
            <div key={i} className="accred-card-item">
              <div className="accred-card-header">
                <h3>{r.organisation}</h3>
                <span className="accred-badge">{r.stage}</span>
              </div>
              
              <div className="accred-card-body">
                <div className="accred-card-row">
                  <span className="accred-card-label">Application No</span>
                  <span className="accred-card-value">{r.applicationNo}</span>
                </div>
                <div className="accred-card-row">
                  <span className="accred-card-label">Reference ID</span>
                  <span className="accred-card-value">{r.referenceId}</span>
                </div>
                <div className="accred-card-row">
                  <span className="accred-card-label">State</span>
                  <span className="accred-card-value">{r.state}</span>
                </div>
                <div className="accred-card-row">
                  <span className="accred-card-label">Category</span>
                  <span className="accred-card-value">{r.assessmentCategory}</span>
                </div>
                <div className="accred-card-row">
                  <span className="accred-card-label">Type</span>
                  <span className="accred-card-value">{r.assessmentType}</span>
                </div>
                <div className="accred-card-row">
                  <span className="accred-card-label">Date</span>
                  <span className="accred-card-value">{r.assessmentDate}</span>
                </div>
                <div className="accred-card-row">
                  <span className="accred-card-label">Capacity</span>
                  <span className="accred-card-value">{r.capacity}</span>
                </div>
              </div>

              <Link 
                to={`/accreditation/accreditation-list/view/${encodeURIComponent(r.applicationNo)}`}
                className="accred-card-action"
              >
                <span className="material-symbols-outlined">visibility</span>
                View Details
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
