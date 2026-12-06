import React, { useEffect, useMemo, useState } from 'react'
import {
  Activity, ArrowRight, Bell, CalendarDays, CheckCircle2, ClipboardList,
  Clock3, HeartPulse, LayoutDashboard, LogOut, Menu, Plus, RefreshCw,
  Search, ShieldCheck, Stethoscope, Users, UserRound, Building2, BedDouble,
  Pill, FileText, UserCog, CalendarClock, X, Pencil, Trash2, Eye, EyeOff,
  ChevronRight, LockKeyhole, Mail, Phone, MapPin, Droplets, Sparkles
} from 'lucide-react'
import './styles.css'

const API = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/$/, '')
const roleLabel = { superadmin: 'Super Admin', patient: 'Patient' }

const modules = [
  { key: 'patients', title: 'Patients', icon: Users, endpoint: 'patients' },
  { key: 'doctors', title: 'Doctors', icon: Stethoscope, endpoint: 'doctors' },
  { key: 'departments', title: 'Departments', icon: Building2, endpoint: 'departments' },
  { key: 'appointments', title: 'Appointments', icon: CalendarDays, endpoint: 'appointments' },
  { key: 'admissions', title: 'Admissions & Beds', icon: BedDouble, endpoint: 'admissions' },
  { key: 'medical-records', title: 'Medical Records', icon: ClipboardList, endpoint: 'medical-records' },
  { key: 'medicines', title: 'Pharmacy Inventory', icon: Pill, endpoint: 'medicines' },
  { key: 'prescriptions', title: 'Prescriptions', icon: FileText, endpoint: 'prescriptions' },
  { key: 'staff', title: 'Staff Directory', icon: UserCog, endpoint: 'staff' },
  { key: 'doctor-schedules', title: 'Doctor Schedules', icon: CalendarClock, endpoint: 'doctor-schedules' },
  { key: 'notifications', title: 'Notifications', icon: Bell, endpoint: 'notifications' },
  { key: 'audit-logs', title: 'Audit Logs', icon: ShieldCheck, endpoint: 'audit-logs', readOnly: true }
]

const f = (name, label, type = 'text', required = false, extra = {}) => ({ name, label, type, required, ...extra })

const fields = {
  patients: [
    f('name', 'Full name', 'text', true),
    f('email', 'Email', 'email', true),
    f('phone', 'Phone', 'tel', true),
    f('age', 'Age', 'number', true),
    f('gender', 'Gender', 'select', true, { options: ['Male', 'Female', 'Other'] }),
    f('address', 'Address', 'textarea', true),
    f('bloodGroup', 'Blood group', 'select', false, { options: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Not specified'] }),
    f('medicalHistory', 'Medical history', 'textarea')
  ],
  doctors: [
    f('name', 'Doctor name', 'text', true),
    f('email', 'Email', 'email', true),
    f('phone', 'Phone', 'tel', true),
    f('specialization', 'Specialization', 'text', true),
    f('department', 'Department', 'text', true),
    f('qualification', 'Qualification', 'text', true),
    f('experience', 'Experience (years)', 'number', true),
    f('consultationFee', 'Consultation fee (₹)', 'number', true),
    f('gender', 'Gender', 'select', true, { options: ['Male', 'Female', 'Other'] }),
    f('availability', 'Availability', 'select', false, { options: ['Available', 'Unavailable'] }),
    f('isActive', 'Active', 'checkbox')
  ],
  departments: [
    f('name', 'Department name', 'text', true),
    f('description', 'Description', 'textarea', true),
    f('headOfDepartment', 'Head of department', 'text', true),
    f('location', 'Location', 'text', true),
    f('contactNumber', 'Contact number', 'tel', true),
    f('isActive', 'Active', 'checkbox')
  ],
  appointments: [
    f('patient', 'Select Patient', 'text', true),
    f('doctor', 'Select Doctor', 'text', true),
    f('appointmentDate', 'Appointment date', 'date', true),
    f('appointmentTime', 'Appointment time', 'text', true),
    f('reason', 'Reason', 'textarea', true),
    f('status', 'Status', 'select', false, { options: ['Pending', 'Confirmed', 'Completed', 'Cancelled'] }),
    f('notes', 'Notes', 'textarea')
  ],
  admissions: [
  f('patient', 'Select Patient', 'text', true),
  f('doctor', 'Select Doctor', 'text', true),
  f('admissionDate', 'Admission date', 'date', true),
  f('dischargeDate', 'Discharge date', 'date'),
  f('roomNumber', 'Room number', 'text', true),
  f('bedNumber', 'Bed number', 'text', true),
  f('admissionReason', 'Admission reason', 'textarea', true),
  f('diagnosis', 'Diagnosis', 'textarea'),
  f('status', 'Status', 'select', false, { options: ['Admitted', 'Discharged', 'Transferred'] }),
  f('notes', 'Notes', 'textarea')
],
  'medical-records': [
    f('patient', 'Select Patient', 'text', true),
    f('doctor', 'Select Doctor', 'text', true),
    f('appointment', 'Select Appointment'),
    f('symptoms', 'Symptoms', 'textarea', true),
    f('diagnosis', 'Diagnosis', 'textarea', true),
    f('treatment', 'Treatment', 'textarea', true),
    f('prescription', 'Prescription', 'textarea'),
    f('testReports', 'Test reports', 'textarea'),
    f('doctorNotes', 'Doctor notes', 'textarea'),
    f('recordDate', 'Record date', 'date')
  ],
  medicines: [
    f('name', 'Medicine name', 'text', true),
    f('category', 'Category', 'text', true),
    f('manufacturer', 'Manufacturer', 'text', true),
    f('batchNumber', 'Batch number', 'text', true),
    f('expiryDate', 'Expiry date', 'date', true),
    f('quantity', 'Quantity', 'number', true),
    f('price', 'Price (₹)', 'number', true),
    f('supplier', 'Supplier', 'text', true),
    f('description', 'Description', 'textarea'),
    f('isActive', 'Active', 'checkbox')
  ],
  prescriptions: [
    f('patient', 'Select Patient', 'text', true),
    f('doctor', 'Select Doctor', 'text', true),
    f('medicalRecord', 'Select Medical Record'),
    f('medicines', 'Medicines JSON array', 'json', true, {
      placeholder: '[{"medicine":"MEDICINE_ID","dosage":"1 tablet","frequency":"Twice daily","duration":"5 days","instructions":"After food"}]'
    }),
    f('diagnosis', 'Diagnosis', 'textarea'),
    f('prescriptionDate', 'Prescription date', 'date'),
    f('notes', 'Notes', 'textarea')
  ],
  staff: [
    f('name', 'Full name', 'text', true),
    f('email', 'Email', 'email', true),
    f('phone', 'Phone', 'tel', true),
    f('role', 'Staff role', 'select', true, { options: ['Super Admin', 'Doctor', 'Receptionist', 'Nurse', 'Pharmacist'] }),
    f('department', 'Department'),
    f('qualification', 'Qualification'),
    f('salary', 'Salary', 'number'),
    f('joiningDate', 'Joining date', 'date'),
    f('isActive', 'Active', 'checkbox')
  ],
  'doctor-schedules': [
    f('doctor', 'Select Doctor', 'text', true),
    f('dayOfWeek', 'Day', 'select', true, { options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] }),
    f('startTime', 'Start time', 'text', true),
    f('endTime', 'End time', 'text', true),
    f('slotDuration', 'Slot duration (minutes)', 'number'),
    f('isAvailable', 'Available', 'checkbox')
  ],
  notifications: [
    f('recipient', 'Select Staff Member'),
    f('patient', 'Select Patient'),
    f('title', 'Title', 'text', true),
    f('message', 'Message', 'textarea', true),
    f('type', 'Type', 'select', false, { options: ['Appointment', 'Billing', 'Admission', 'Pharmacy', 'General'] }),
    f('isRead', 'Read', 'checkbox'),
    f('relatedId', 'Related record ID')
  ],
  'audit-logs': [
    f('userId', 'User ID'),
    f('userName', 'User name', 'text', true),
    f('userRole', 'User role', 'text', true),
    f('action', 'Action', 'text', true),
    f('module', 'Module', 'text', true),
    f('description', 'Description', 'textarea', true),
    f('ipAddress', 'IP address')
  ]
}

const responseKeys = {
  patients: 'patients',
  doctors: 'doctors',
  departments: 'departments',
  appointments: 'appointments',
  admissions: 'admissions',
  'medical-records': 'records',
  medicines: 'medicines',
  prescriptions: 'prescriptions',
  staff: 'staff',
  'doctor-schedules': 'schedules',
  notifications: 'notifications',
  'audit-logs': 'logs'
}

const idOf = x => x?._id || x?.id
const pretty = v => v == null || v === '' ? '—' : typeof v === 'object' ? (v.name || v._id || JSON.stringify(v)) : typeof v === 'boolean' ? (v ? 'Yes' : 'No') : String(v)
const dateOnly = v => v ? String(v).slice(0, 10) : '—'

function Brand() {
  return (
    <div className="brand">
      <div className="brand-icon"><HeartPulse size={23} /></div>
      <div><b>MediCare<span>Pro</span></b><small>HOSPITAL MANAGEMENT</small></div>
    </div>
  )
}

function AuthScreen({ onLogin }) {
  const [mode, setMode] = useState('login')
  const [loginType, setLoginType] = useState('patient')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)

    try {
      const endpoint = mode === 'login' ? '/auth/login' : '/auth/register'
      const res = await fetch(API + endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mode === 'login' ? { email, password } : { name, email, password })
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.message || 'Unable to continue')

      const expectedRole = loginType === 'admin' ? 'superadmin' : 'patient'

      if (mode === 'login' && data.user?.role !== expectedRole) {
        throw new Error(
          loginType === 'admin'
            ? 'This account is not a Super Admin account. Choose Patient Login or use an admin account.'
            : 'This account is not a Patient account. Choose Admin Login if you are hospital staff.'
        )
      }

      onLogin(data.token, data.user)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="auth-layout">
      <section className="auth-visual">
        <div className="auth-top">
          <Brand />
          <span className="secure-label"><ShieldCheck size={15} /> SECURE HEALTHCARE</span>
        </div>

        <div className="auth-copy">
          <span className="eyebrow light">COMPASSION MEETS CARE</span>
          <h1>Better care.<br /><em>Closer</em> to you.</h1>
          <p>A connected hospital experience for patients and the people who care for them.</p>
          <div className="trust-points">
            <span><CheckCircle2 /> Secure sign in</span>
            <span><CheckCircle2 /> Connected care</span>
          </div>
        </div>

        <div className="visual-caption">A calmer, more connected healthcare experience</div>
      </section>

      <section className="auth-panel">
        <div className="mobile-brand"><Brand /></div>

        <div className="auth-card">
          <div className="auth-symbol"><HeartPulse size={24} /></div>
          <span className="eyebrow">WELCOME TO MEDICARE PRO</span>
          <h2>{mode === 'login' ? 'Choose your login' : 'Create your patient account'}</h2>
          <p className="muted">
            {mode === 'login'
              ? 'Select the correct portal to continue securely.'
              : 'Register as a patient to create your secure login.'}
          </p>

          {mode === 'login' && (
            <div className="login-role-grid">
              <button
                type="button"
                className={loginType === 'patient' ? 'selected' : ''}
                onClick={() => { setLoginType('patient'); setError('') }}
              >
                <UserRound size={20} />
                <b>Patient Login</b>
                <small>Book visits and view your health information</small>
              </button>

              <button
                type="button"
                className={loginType === 'admin' ? 'selected' : ''}
                onClick={() => { setLoginType('admin'); setError('') }}
              >
                <ShieldCheck size={20} />
                <b>Admin Login</b>
                <small>Manage doctors, patients and hospital operations</small>
              </button>
            </div>
          )}

          <form onSubmit={submit}>
            {mode === 'register' && (
              <>
                <label>Full name</label>
                <div className="input-wrap">
                  <UserRound size={17} />
                  <input
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                    placeholder="Your full name"
                  />
                </div>
              </>
            )}

            <label>Email address</label>
            <div className="input-wrap">
              <Mail size={17} />
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
              />
            </div>

            <label>Password</label>
            <div className="input-wrap">
              <LockKeyhole size={17} />
              <input
                type={show ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                minLength={8}
                placeholder="At least 8 characters"
              />
              <button type="button" className="show-pass" onClick={() => setShow(!show)}>
                {show ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>

            {error && <div className="error-box">{error}</div>}

            <button className="btn primary full" disabled={busy}>
              {busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create patient account'}
              <ArrowRight size={16} />
            </button>
          </form>

          <p className="switch-auth">
            {mode === 'login' ? 'New patient?' : 'Already registered?'}
            {' '}
            <button onClick={() => {
              setMode(mode === 'login' ? 'register' : 'login')
              setLoginType('patient')
              setError('')
            }}>
              {mode === 'login' ? 'Create an account' : 'Sign in'}
            </button>
          </p>

          <div className="auth-note">
            <ShieldCheck size={17} />
            <span>
              <b>Private and secure access</b>
              <small>Staff accounts are created by the Super Admin. Public registration is patient-only.</small>
            </span>
          </div>
        </div>

        <div className="auth-footer">© 2026 MediCare Pro · Educational capstone project</div>
      </section>
    </div>
  )
}

function Field({ field, value, onChange }) {
  const props = {
    value: value ?? '',
    required: field.required,
    placeholder: field.placeholder || `Enter ${field.label.toLowerCase()}`,
    onChange: e => onChange(field.name, e.target.value)
  }

  if (field.type === 'checkbox') {
    return (
      <label className="check-input">
        <input
          type="checkbox"
          checked={!!value}
          onChange={e => onChange(field.name, e.target.checked)}
        />
        {field.label}
      </label>
    )
  }

  if (field.type === 'select') {
    return (
      <select {...props}>
        <option value="">Select {field.label}</option>
        {field.options.map(o => <option key={o}>{o}</option>)}
      </select>
    )
  }

  if (field.type === 'textarea' || field.type === 'json') {
    return <textarea {...props} rows={field.type === 'json' ? 5 : 3} />
  }

  return <input {...props} type={field.type || 'text'} min={field.type === 'number' ? 0 : undefined} />
}


function RecordModal({ module, row, onClose, onSave, busy, token }) {
  const [options, setOptions] = useState({
    doctors: [],
    patients: [],
    appointments: [],
    records: [],
    staff: [],
    admissions: [],
    prescriptions: []
  })
  const [loadError, setLoadError] = useState('')
  const schema = fields[module.key] || []

  const [values, setValues] = useState(() =>
    Object.fromEntries(
      schema.map(x => [
        x.name,
        x.type === 'checkbox'
          ? (row?.[x.name] ?? (x.name === 'isActive' || x.name === 'isAvailable'))
          : x.type === 'json'
            ? (row?.[x.name] ? JSON.stringify(row[x.name], null, 2) : '[]')
            : x.type === 'date'
              ? (dateOnly(row?.[x.name]) === '—' ? '' : dateOnly(row?.[x.name]))
              : row?.[x.name] && typeof row[x.name] === 'object'
                ? (row[x.name]._id || '')
                : row?.[x.name] ?? ''
      ])
    )
  )

  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    const headers = { Authorization: `Bearer ${token}` }

    const endpointsByModule = {
      admissions: ['doctors', 'patients'],
      appointments: ['doctors', 'patients'],
      'medical-records': ['doctors', 'patients', 'appointments'],
      prescriptions: ['doctors', 'patients', 'medical-records'],
      notifications: ['staff', 'patients', 'appointments', 'admissions', 'medical-records', 'prescriptions'],
      'doctor-schedules': ['doctors']
    }

    const responseKeys = {
      doctors: 'doctors',
      patients: 'patients',
      appointments: 'appointments',
      'medical-records': 'records',
      staff: 'staff',
      admissions: 'admissions',
      prescriptions: 'prescriptions'
    }

    async function loadOptions() {
      const endpoints = endpointsByModule[module.key] || []
      if (!endpoints.length) return

      try {
        const loaded = {}
        await Promise.all(endpoints.map(async endpoint => {
          const response = await fetch(`${API}/${endpoint}`, { headers })
          const data = await response.json().catch(() => ({}))
          if (!response.ok) {
            throw new Error(data.message || `Could not load ${endpoint}`)
          }
          const key = responseKeys[endpoint]
          loaded[key] = Array.isArray(data) ? data : (data[key] || data.data || [])
        }))

        if (active) {
          setOptions(prev => ({ ...prev, ...loaded }))
        }
      } catch (err) {
        if (active) setLoadError(err.message)
      }
    }

    loadOptions()
    return () => { active = false }
  }, [module.key, token])

  function change(k, v) {
    setValues(p => ({ ...p, [k]: v }))
  }

  const dropdownFields = {
    patient: ['admissions', 'appointments', 'medical-records', 'prescriptions', 'notifications'],
    doctor: ['admissions', 'appointments', 'medical-records', 'prescriptions', 'doctor-schedules'],
    appointment: ['medical-records'],
    medicalRecord: ['prescriptions'],
    recipient: ['notifications'],
    relatedId: ['notifications']
  }

  function getDropdown(fieldName) {
    if (fieldName === 'patient') return options.patients.map(p => ({
      id: idOf(p), label: `${p.name || 'Unnamed patient'}${p.email ? ` · ${p.email}` : ''}`
    }))
    if (fieldName === 'doctor') return options.doctors.map(d => ({
      id: idOf(d), label: `${d.name || 'Unnamed doctor'} · ${d.specialization || 'Doctor'}`
    }))
    if (fieldName === 'appointment') return options.appointments.map(a => ({
      id: idOf(a),
      label: `${a.patient?.name || 'Patient'} · ${a.doctor?.name || 'Doctor'} · ${dateOnly(a.appointmentDate)}`
    }))
    if (fieldName === 'medicalRecord') return options.records.map(r => ({
      id: idOf(r),
      label: `${r.patient?.name || 'Patient'} · ${r.diagnosis || r.symptoms || 'Medical record'}`
    }))
    if (fieldName === 'recipient') return options.staff.map(s => ({
      id: idOf(s), label: `${s.name || 'Staff'} · ${s.role || s.email || ''}`
    }))
    if (fieldName === 'relatedId') {
      return [
        ...options.appointments.map(a => ({ id: idOf(a), label: `Appointment · ${a.patient?.name || 'Patient'} · ${dateOnly(a.appointmentDate)}` })),
        ...options.admissions.map(a => ({ id: idOf(a), label: `Admission · ${a.patient?.name || 'Patient'} · ${a.roomNumber || ''}` })),
        ...options.records.map(r => ({ id: idOf(r), label: `Medical record · ${r.patient?.name || 'Patient'} · ${r.diagnosis || 'Record'}` })),
        ...options.prescriptions.map(p => ({ id: idOf(p), label: `Prescription · ${p.patient?.name || 'Patient'} · ${dateOnly(p.prescriptionDate)}` }))
      ]
    }
    return []
  }

  async function submit(e) {
    e.preventDefault()
    setError('')
    const payload = { ...values }

    for (const x of schema) {
      if (x.type === 'number' && payload[x.name] !== '') {
        payload[x.name] = Number(payload[x.name])
      }
      if (x.type === 'json') {
        try {
          payload[x.name] = JSON.parse(payload[x.name] || '[]')
        } catch {
          setError('Medicines must be valid JSON.')
          return
        }
      }
      if (payload[x.name] === '') delete payload[x.name]
    }

    try {
      await onSave(payload)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="modal-shade" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-title">
          <div>
            <span className="eyebrow">MEDICARE PRO · {module.title.toUpperCase()}</span>
            <h2>{row ? 'Edit record' : `Add ${module.title}`}</h2>
          </div>
          <button className="icon-button" onClick={onClose}><X /></button>
        </div>

        <form onSubmit={submit}>
          <div className="form-grid">
            {schema.map(x => {
              const isDropdown = dropdownFields[x.name]?.includes(module.key)
              const dropdownOptions = isDropdown ? getDropdown(x.name) : []

              return (
                <div className={`form-field ${['textarea', 'json'].includes(x.type) ? 'wide' : ''}`} key={x.name}>
                  {x.type !== 'checkbox' && <label>{x.label}{x.required ? ' *' : ''}</label>}

                  {isDropdown ? (
                    <select
                      required={x.required}
                      value={values[x.name] || ''}
                      onChange={e => change(x.name, e.target.value)}
                    >
                      <option value="">Select {x.label.replace(/^Select /, '')}</option>
                      {dropdownOptions.map(option => (
                        <option key={option.id} value={option.id}>{option.label}</option>
                      ))}
                    </select>
                  ) : (
                    <Field field={x} value={values[x.name]} onChange={change} />
                  )}
                </div>
              )
            })}
          </div>

          {loadError && <div className="error-box">Dropdown options could not be loaded: {loadError}</div>}
          {error && <div className="error-box">{error}</div>}

          <div className="modal-actions">
            <button type="button" className="btn light-btn" onClick={onClose}>Cancel</button>
            <button className="btn primary" disabled={busy}>
              {busy ? 'Saving…' : row ? 'Save changes' : 'Create record'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

function AdminCrud({ module, token, setNotice }) {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(null)
  const [busy, setBusy] = useState(false)

  const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json'
  }

  async function request(path = '', opts = {}) {
    const r = await fetch(`${API}/${module.endpoint}${path}`, {
      ...opts,
      headers: { ...headers, ...opts.headers }
    })
    const d = await r.json().catch(() => ({}))
    if (!r.ok) throw new Error(d.message || `API error ${r.status}`)
    return d
  }

  async function load() {
    setLoading(true)
    setError('')
    try {
      const d = await request()
      const arr = d[responseKeys[module.key]] ?? d.data ?? []
      setRows(Array.isArray(arr) ? arr : [])
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [module.key])

  const shown = useMemo(
    () => rows.filter(x => JSON.stringify(x).toLowerCase().includes(search.toLowerCase())),
    [rows, search]
  )

  async function save(payload) {
    setBusy(true)
    try {
      await request(modal.row ? `/${idOf(modal.row)}` : '', {
        method: modal.row ? 'PUT' : 'POST',
        body: JSON.stringify(payload)
      })
      setModal(null)
      setNotice(`${module.title} ${modal.row ? 'updated' : 'created'} successfully.`)
      await load()
    } finally {
      setBusy(false)
    }
  }

  async function remove(row) {
    if (!window.confirm('Delete this record permanently?')) return

    try {
      await request(`/${idOf(row)}`, { method: 'DELETE' })
      setNotice('Record deleted successfully.')
      await load()
    } catch (e) {
      setError(e.message)
    }
  }

  const cols = (fields[module.key] || []).slice(0, 5)

  return (
    <div className="page-stack">
      <div className="page-heading">
        <div>
          <span className="eyebrow">ADMINISTRATION / RECORDS</span>
          <h1>{module.title}</h1>
          <p>Manage hospital records connected to your MongoDB database.</p>
        </div>

        <div className="heading-actions">
          <button className="btn light-btn" onClick={load}><RefreshCw size={15} /> Refresh</button>
          {!module.readOnly && (
            <button className="btn primary" onClick={() => setModal({ row: null })}>
              <Plus size={16} /> Add new
            </button>
          )}
        </div>
      </div>

      <div className="toolbar">
        <div className="search-box">
          <Search size={16} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={`Search ${module.title.toLowerCase()}…`}
          />
        </div>
        <span>{shown.length} records</span>
      </div>

      {error && <div className="error-box">{error}</div>}

      <div className="data-card">
        {loading ? (
          <div className="empty"><RefreshCw className="spin" /> Loading records…</div>
        ) : shown.length === 0 ? (
          <div className="empty">
            <ClipboardList size={30} />
            <b>No records found</b>
            <span>{rows.length ? 'Try a different search.' : 'Create your first record using Add new.'}</span>
          </div>
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  {cols.map(c => <th key={c.name}>{c.label}</th>)}
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {shown.map(row => (
                  <tr key={idOf(row)}>
                    {cols.map(c => (
                      <td key={c.name} title={pretty(row[c.name])}>{pretty(row[c.name])}</td>
                    ))}
                    <td>{dateOnly(row.createdAt)}</td>
                    <td>
                      <div className="row-actions">
                        <button title="Edit" onClick={() => setModal({ row })}><Pencil size={15} /></button>
                        {!module.readOnly && (
                          <button title="Delete" className="danger" onClick={() => remove(row)}>
                            <Trash2 size={15} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {module.key === 'staff' && (
        <div className="info-note">
          Staff directory details and login accounts are separate in the existing backend. Use the existing <code>/api/auth/create-staff</code> endpoint to create staff login credentials.
        </div>
      )}

      {module.key === 'prescriptions' && (
        <div className="info-note">
          Enter medicines as a JSON array. Each item needs medicine ID, dosage, frequency and duration.
        </div>
      )}

      {modal && (
        <RecordModal
          module={module}
          row={modal.row}
          onClose={() => setModal(null)}
          onSave={save}
          busy={busy}
          token={token}
        />
      )}
    </div>
  )
}

function AdminHome({ token, setActive }) {
  const [stats, setStats] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let live = true
    const keys = ['patients', 'doctors', 'departments', 'appointments', 'admissions', 'medicines', 'prescriptions', 'staff']

    Promise.all(keys.map(async key => {
      try {
        const r = await fetch(`${API}/${key}`, { headers: { Authorization: `Bearer ${token}` } })
        const d = await r.json()
        const arr = d[key] || []
        return [key, r.ok && Array.isArray(arr) ? arr.length : '—']
      } catch {
        return [key, '—']
      }
    })).then(v => {
      if (live) setStats(Object.fromEntries(v))
    }).finally(() => live && setLoading(false))

    return () => { live = false }
  }, [token])

  const tiles = [
    ['Patients', stats.patients, Users, 'patients'],
    ['Doctors', stats.doctors, Stethoscope, 'doctors'],
    ['Appointments', stats.appointments, CalendarDays, 'appointments'],
    ['Departments', stats.departments, Building2, 'departments'],
    ['Admissions', stats.admissions, BedDouble, 'admissions'],
    ['Medicines', stats.medicines, Pill, 'medicines']
  ]

  return (
    <div className="page-stack">
      <div className="welcome-banner">
        <div>
          <span className="eyebrow light">SUPER ADMIN WORKSPACE</span>
          <h1>Good to see you.</h1>
          <p>Manage your hospital operations from one connected dashboard.</p>
          <button className="btn white-btn" onClick={() => setActive('patients')}>
            Manage patients <ArrowRight size={15} />
          </button>
        </div>
        <img
          src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=1000&q=85"
          alt="Healthcare professional in a modern hospital"
        />
      </div>

      <div className="section-title">
        <div><h2>Hospital overview</h2><p>Live counts from your connected backend</p></div>
        <span className="live-status"><i /> API connected</span>
      </div>

      <div className="stats-grid">
        {tiles.map(([label, value, Icon, key], i) => (
          <button className="stat-card" key={key} onClick={() => setActive(key)}>
            <span className={`stat-icon tone-${i % 4}`}><Icon size={19} /></span>
            <span className="stat-label">{label}</span>
            <b>{loading ? '…' : value ?? '—'}</b>
            <small>View records <ChevronRight size={13} /></small>
          </button>
        ))}
      </div>

      <div className="home-columns">
        <section className="feature-card">
          <div className="section-title">
            <div><h2>Admin shortcuts</h2><p>Common management tasks</p></div>
          </div>
          <div className="shortcut-grid">
            {modules.slice(0, 8).map(m => (
              <button key={m.key} onClick={() => setActive(m.key)}>
                <m.icon size={18} />
                <span>{m.title}</span>
                <ArrowRight size={14} />
              </button>
            ))}
          </div>
        </section>

        <section className="photo-card">
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85"
            alt="Doctor consulting a patient"
          />
          <div>
            <span className="eyebrow light">CARE FIRST</span>
            <h2>Every record supports better care.</h2>
            <p>Keep patient, clinical and operational information organized in one place.</p>
          </div>
        </section>
      </div>
    </div>
  )
}

function PatientPortal({ user, token }) {
  const [profile, setProfile] = useState(user)
  const [active, setActive] = useState('home')
  const [bookingStep, setBookingStep] = useState(1)

  const [booking, setBooking] = useState({
    department: '',
    doctor: '',
    date: '',
    time: '',
    reason: ''
  })

  const [doctorOptions, setDoctorOptions] = useState([])
  const [departmentOptions, setDepartmentOptions] = useState([])
  const [scheduleOptions, setScheduleOptions] = useState([])
  const [appointments, setAppointments] = useState([])

  const [loadingAppointments, setLoadingAppointments] = useState(false)
  const [doctorLoading, setDoctorLoading] = useState(false)
  const [slotLoading, setSlotLoading] = useState(false)
  const [bookingLoading, setBookingLoading] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('UPI')

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json'
  }

  // Load logged-in user
  useEffect(() => {
    fetch(`${API}/auth/me`, { headers })
      .then(r => r.json())
      .then(d => {
        if (d.user) setProfile(d.user)
      })
      .catch(() => {})
  }, [token])

  // Load active departments from the database for appointment booking
  useEffect(() => {
    let live = true

    fetch(`${API}/departments`, { headers })
      .then(async r => {
        const d = await r.json()
        if (!r.ok) throw new Error(d.message || 'Could not load departments')
        return d
      })
      .then(d => {
        if (live) {
          const list = d.departments || d.data || []
          setDepartmentOptions(list.filter(department => department.isActive !== false))
        }
      })
      .catch(e => {
        if (live) setError(e.message)
      })

    return () => { live = false }
  }, [token])

  // Load doctors
  useEffect(() => {
    let live = true
    setDoctorLoading(true)

    fetch(`${API}/doctors`, { headers })
      .then(async r => {
        const d = await r.json()
        if (!r.ok) throw new Error(d.message || 'Could not load doctors')
        return d
      })
      .then(d => {
        if (live) setDoctorOptions(d.doctors || d.data || [])
      })
      .catch(e => {
        if (live) setError(e.message)
      })
      .finally(() => {
        if (live) setDoctorLoading(false)
      })

    return () => { live = false }
  }, [token])

  // Load doctor schedules
  useEffect(() => {
    if (!booking.doctor || !booking.date) {
      setScheduleOptions([])
      return
    }

    let live = true
    setSlotLoading(true)

    fetch(`${API}/doctor-schedules`, { headers })
      .then(async r => {
        const d = await r.json()
        if (!r.ok) throw new Error(d.message || 'Could not load schedules')
        return d
      })
      .then(d => {
        if (!live) return

        const all = d.schedules || d.data || []
        const day = new Date(`${booking.date}T00:00:00`)
          .toLocaleDateString('en-US', { weekday: 'long' })

        setScheduleOptions(
          all.filter(s =>
            String(s.doctor?._id || s.doctor) === booking.doctor &&
            (s.dayOfWeek === day || s.day === day) &&
            s.isAvailable !== false
          )
        )
      })
      .catch(e => {
        if (live) setError(e.message)
      })
      .finally(() => {
        if (live) setSlotLoading(false)
      })

    return () => { live = false }
  }, [booking.doctor, booking.date, token])

  // Load patient's own appointments
  async function loadAppointments() {
    setLoadingAppointments(true)
    setError('')

    try {
      const r = await fetch(`${API}/appointments`, { headers })
      const d = await r.json()

      if (!r.ok) {
        throw new Error(d.message || 'Could not load appointments')
      }

      setAppointments(d.appointments || d.data || [])
    } catch (e) {
      setError(e.message)
    } finally {
      setLoadingAppointments(false)
    }
  }

  useEffect(() => {
    if (active === 'appointments') {
      loadAppointments()
    }
  }, [active, token])

  // Step 3: Validate details and move to the payment screen
  function confirmBooking() {
    if (!booking.doctor || !booking.date || !booking.time || !booking.reason.trim()) {
      setError('Please complete all appointment details.')
      return
    }

    setError('')
    setSuccess('')
    setBookingStep(4)
  }

  // Step 4: Simulate payment, then save the appointment in MongoDB
  async function completePayment() {
    setBookingLoading(true)
    setError('')
    setSuccess('')

    try {
      const r = await fetch(`${API}/appointments`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          doctor: booking.doctor,
          appointmentDate: booking.date,
          appointmentTime: booking.time,
          reason: booking.reason.trim()
        })
      })

      const d = await r.json()

      if (!r.ok) {
        throw new Error(d.message || 'Appointment booking failed')
      }

      // Refresh appointments from database
      const listResponse = await fetch(`${API}/appointments`, { headers })
      const listData = await listResponse.json()

      if (listResponse.ok) {
        setAppointments(listData.appointments || listData.data || [])
      }

      setSuccess(
        paymentMethod === 'Pay at Hospital'
          ? 'Appointment confirmed. You can pay at the hospital.'
          : `Demo payment successful via ${paymentMethod}. Your appointment has been booked.`
      )

      setBooking({
        department: '',
        doctor: '',
        date: '',
        time: '',
        reason: ''
      })

      setBookingStep(1)
      setActive('appointments')
    } catch (e) {
      setError(e.message)
    } finally {
      setBookingLoading(false)
    }
  }

  async function cancelAppointment(id) {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) return

    setError('')

    try {
      const r = await fetch(`${API}/appointments/${id}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify({ status: 'Cancelled' })
      })

      const d = await r.json()

      if (!r.ok) throw new Error(d.message || 'Cancellation failed')

      await loadAppointments()
      setSuccess('Appointment cancelled successfully.')
    } catch (e) {
      setError(e.message)
    }
  }

  const nav = [
    ['home', 'Overview', LayoutDashboard],
    ['book', 'Book appointment', CalendarDays],
    ['appointments', 'My appointments', ClipboardList],
    ['notifications', 'Notifications', Bell],
    ['records', 'Medical records', FileText],
    ['prescriptions', 'Prescriptions', Pill],
    ['profile', 'My profile', UserRound],
    ['help', 'Help center', HeartPulse],
    ['support', 'Customer care', Phone]
  ]

  const panelTitle = nav.find(x => x[0] === active)?.[1] || 'Overview'

  const goBook = () => {
    setError('')
    setSuccess('')
    setActive('book')
    setBookingStep(1)
  }

  const selectedDoctor = doctorOptions.find(d => idOf(d) === booking.doctor)
  const consultationFee = Number(selectedDoctor?.consultationFee ?? 800)

  return (
    <div className="patient-workspace">
      <aside className="patient-nav">
        <Brand />
        <div className="patient-nav-label">PATIENT MENU</div>

        {nav.map(([key, label, Icon]) => (
          <button
            key={key}
            className={`patient-nav-link ${active === key ? 'active' : ''}`}
            onClick={() => setActive(key)}
          >
            <Icon size={17} />
            {label}
          </button>
        ))}

        <div className="patient-nav-help">
          Need assistance?
          <b>We're here to help.</b>
          <button onClick={() => setActive('support')}>
            Contact support <ArrowRight size={13} />
          </button>
        </div>
      </aside>

      <section className="patient-main">
        <div className="patient-page-heading">
          <div>
            <span className="eyebrow">PATIENT PORTAL</span>
            <h1>{panelTitle}</h1>
            <p>Welcome back, {profile?.name?.split(' ')[0] || 'there'}.</p>
          </div>

          <button className="btn primary" onClick={goBook}>
            <Plus size={15} /> Book appointment
          </button>
        </div>

        {error && <div className="error-box">{error}</div>}
        {success && <div className="notice">{success}</div>}

        {active === 'home' && (
          <>
            <div className="patient-hero compact">
              <div>
                <span className="eyebrow light">YOUR PERSONAL CARE SPACE</span>
                <h2>Your health, all in one place.</h2>
                <p>Manage appointments and your hospital visits.</p>
                <button className="btn white-btn" onClick={goBook}>
                  Book an appointment <ArrowRight size={14} />
                </button>
              </div>
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=85"
                alt="Doctor speaking with a patient"
              />
            </div>

            <div className="patient-quick-grid">
              {nav.slice(1).map(([key, label, Icon]) => (
                <button key={key} onClick={() => setActive(key)}>
                  <span><Icon size={19} /></span>
                  <b>{label}</b>
                  <small>Open {label.toLowerCase()}</small>
                  <ArrowRight size={15} />
                </button>
              ))}
            </div>
          </>
        )}

        {active === 'appointments' && (
          <div className="patient-panel">
            <div className="panel-heading">
              <div>
                <h3>My appointments</h3>
                <p>Your upcoming visits and appointment history</p>
              </div>

              <button className="btn light-btn" onClick={loadAppointments}>
                <RefreshCw size={15} /> Refresh
              </button>

              <button className="btn primary" onClick={goBook}>
                <Plus size={14} /> New appointment
              </button>
            </div>

            {loadingAppointments ? (
              <div className="empty">Loading appointments...</div>
            ) : appointments.length === 0 ? (
              <div className="patient-empty">
                <div><CalendarDays size={22} /></div>
                <b>No appointments found</b>
                <p>Your booked appointments will appear here.</p>
                <button className="btn primary" onClick={goBook}>
                  Book your first appointment
                </button>
              </div>
            ) : (
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Doctor</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Reason</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {appointments.map(a => (
                      <tr key={idOf(a)}>
                        <td>{a.doctor?.name || 'Doctor'}</td>
                        <td>{dateOnly(a.appointmentDate)}</td>
                        <td>{a.appointmentTime}</td>
                        <td>{a.reason}</td>
                        <td>{a.status}</td>
                        <td>
                          {a.status === 'Pending' && (
                            <button
                              className="btn light-btn"
                              onClick={() => cancelAppointment(idOf(a))}
                            >
                              Cancel
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {active === 'book' && (
          <div className="patient-panel">
            <div className="panel-heading">
              <div>
                <h3>Book an appointment</h3>
                <p>Choose your doctor and consultation slot</p>
              </div>
              <span className="step-label">Step {bookingStep} of 4</span>
            </div>

            <div className="booking-progress">
              <i style={{ width: `${bookingStep * 25}%` }} />
            </div>

            {bookingStep === 1 && (
              <div className="booking-form">
                <label>
                  Choose department
                  <select
                    value={booking.department}
                    onChange={e => setBooking({ ...booking, department: e.target.value })}
                  >
                    <option value="">Select department</option>
                    {departmentOptions.map(department => (
                      <option key={idOf(department)} value={department.name}>
                        {department.name}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="booking-actions">
                  <button
                    className="btn primary"
                    disabled={!booking.department}
                    onClick={() => setBookingStep(2)}
                  >
                    Continue <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}

            {bookingStep === 2 && (
              <div className="booking-form">
                <label>
                  Select doctor
                  <select
                    value={booking.doctor}
                    onChange={e => setBooking({ ...booking, doctor: e.target.value, time: '' })}
                  >
                    <option value="">
                      {doctorLoading ? 'Loading doctors...' : 'Select doctor'}
                    </option>

                    {doctorOptions
                      .filter(d => !booking.department || d.department === booking.department)
                      .map(d => (
                        <option key={idOf(d)} value={idOf(d)}>
                          {d.name} · {d.specialization}
                        </option>
                      ))}
                  </select>
                </label>

                <label>
                  Preferred date
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={booking.date}
                    onChange={e => setBooking({ ...booking, date: e.target.value, time: '' })}
                  />
                </label>

                <label>
                  Available time
                  <select
                    value={booking.time}
                    onChange={e => setBooking({ ...booking, time: e.target.value })}
                  >
                    <option value="">
                      {slotLoading ? 'Loading slots...' : 'Select available time'}
                    </option>

                    {scheduleOptions.map(s => (
                      <option
                        key={idOf(s)}
                        value={`${s.startTime}-${s.endTime}`}
                      >
                        {s.startTime} – {s.endTime}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="booking-actions">
                  <button className="btn light-btn" onClick={() => setBookingStep(1)}>
                    Back
                  </button>

                  <button
                    className="btn primary"
                    disabled={!booking.doctor || !booking.date || !booking.time}
                    onClick={() => setBookingStep(3)}
                  >
                    Continue <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}

            {bookingStep === 3 && (
              <div className="booking-form">
                <label>
                  Reason for visit
                  <textarea
                    value={booking.reason}
                    onChange={e => setBooking({ ...booking, reason: e.target.value })}
                    placeholder="Briefly describe your reason for visiting"
                  />
                </label>

                <div className="booking-note">
                  <ShieldCheck size={16} />
                  Continue to the payment screen to confirm your appointment.
                </div>

                <div className="booking-actions">
                  <button className="btn light-btn" onClick={() => setBookingStep(2)}>
                    Back
                  </button>

                  <button
                    className="btn primary"
                    disabled={bookingLoading || !booking.reason.trim()}
                    onClick={confirmBooking}
                  >
                    Continue to payment <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}

            {bookingStep === 4 && (
              <div className="booking-form">
                <div className="payment-summary">
                  <span className="eyebrow">DEMO CHECKOUT</span>
                  <h3>Appointment Payment</h3>
                  <p>Consultation fee</p>
                  <strong>₹{consultationFee.toLocaleString('en-IN')}.00</strong>
                  <small>This is a demo payment. No real money will be charged.</small>
                </div>

                <label>
                  Choose payment method
                  <select
                    value={paymentMethod}
                    onChange={e => setPaymentMethod(e.target.value)}
                  >
                    <option value="UPI">UPI</option>
                    <option value="Credit / Debit Card">Credit / Debit Card</option>
                    <option value="Net Banking">Net Banking</option>
                    <option value="Pay at Hospital">Pay at Hospital</option>
                  </select>
                </label>

                <div className="booking-note">
                  <ShieldCheck size={16} />
                  This is a simulated payment for demonstration. Do not enter real card details or UPI PIN.
                </div>

                <div className="booking-actions">
                  <button
                    className="btn light-btn"
                    disabled={bookingLoading}
                    onClick={() => setBookingStep(3)}
                  >
                    Back
                  </button>

                  <button
                    className="btn primary"
                    disabled={bookingLoading}
                    onClick={completePayment}
                  >
                    {bookingLoading
                      ? 'Processing...'
                      : paymentMethod === 'Pay at Hospital'
                        ? 'Confirm Booking'
                        : `Pay ₹${consultationFee.toLocaleString('en-IN')} (Demo)`}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {active === 'profile' && (
          <div className="patient-panel">
            <h3>My profile</h3>
            <div className="patient-detail-grid">
              <div><small>Name</small><b>{profile?.name || '—'}</b></div>
              <div><small>Email</small><b>{profile?.email || '—'}</b></div>
              <div><small>Role</small><b>Patient</b></div>
            </div>
          </div>
        )}

        {active === 'notifications' && (
          <div className="patient-panel">
            <h3>Notifications</h3>
            <p>Your appointment updates will appear here.</p>
          </div>
        )}

        {active === 'records' && (
          <div className="patient-panel">
            <h3>Medical records</h3>
            <p>Your medical records will appear here when available.</p>
          </div>
        )}

        {active === 'prescriptions' && (
          <div className="patient-panel">
            <h3>Prescriptions</h3>
            <p>Your prescriptions will appear here when available.</p>
          </div>
        )}

        {active === 'help' && (
  <div className="patient-panel">
    <h2>Help Center</h2>
    <p className="panel-subtitle">
      Welcome to MediCare Pro! Find help with your hospital services.
    </p>

    <div className="support-card">
      <h3>How can we help you?</h3>

      <div className="help-item">
        <h4>How to book an appointment?</h4>
        <p>Go to Appointments, select your preferred doctor and available time slot, then confirm your booking.</p>
      </div>

      <div className="help-item">
        <h4>How to check appointments?</h4>
        <p>Open My Appointments to view your upcoming and previous appointments.</p>
      </div>

      <div className="help-item">
        <h4>How to access medical records?</h4>
        <p>Open Medical Records to view your diagnosis, treatment details and medical history.</p>
      </div>

      <div className="help-item">
        <h4>How to view prescriptions?</h4>
        <p>Visit the Prescriptions section to check prescriptions added by your doctor.</p>
      </div>

      <div className="help-item">
        <h4>Need more assistance?</h4>
        <p>Please contact our Customer Care team for further assistance.</p>
      </div>
    </div>
  </div>
)}

        {active === 'support' && (
  <div className="patient-panel">
    <h2>Customer Care</h2>
    <p className="panel-subtitle">
      We are here to help you. Contact MediCare Pro for assistance.
    </p>

    <div className="support-card">
      <h3>Get in Touch</h3>

      <div className="help-item">
        <h4>📞 Phone Support</h4>
        <p>Contact the hospital reception for appointment and patient-related assistance.</p>
      </div>

      <div className="help-item">
        <h4>✉️ Email Support</h4>
        <p>Send your queries to the hospital support team through email.</p>
      </div>

      <div className="help-item">
        <h4>🏥 Hospital Support</h4>
        <p>Visit the hospital reception for in-person assistance.</p>
      </div>

      <div className="help-item">
        <h4>Working Hours</h4>
        <p>Please contact hospital reception to confirm support availability.</p>
      </div>
    </div>
  </div>
)}
      </section>
    </div>
  )
}

function InfoIcon() { return <Activity size={16} /> }
function MessageSquareIcon() { return <ClipboardList size={20} /> }

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem('medicare_token') || '')
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('medicare_user') || 'null')
    } catch {
      return null
    }
  })

  const [active, setActive] = useState('overview')
  const [notice, setNotice] = useState('')
  const [search, setSearch] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  function login(t, u) {
    localStorage.setItem('medicare_token', t)
    localStorage.setItem('medicare_user', JSON.stringify(u))
    setToken(t)
    setUser(u)
    setActive('overview')
  }

  function logout() {
    localStorage.removeItem('medicare_token')
    localStorage.removeItem('medicare_user')
    setToken('')
    setUser(null)
    setActive('overview')
  }

  if (!token || !user) return <AuthScreen onLogin={login} />

  if (user.role === 'patient') {
    return (
      <div className="app-shell patient-shell">
        <header className="patient-topbar">
          <Brand />
          <div className="patient-user">
            <span>{user.name}</span>
            <button className="btn light-btn" onClick={logout}>
              <LogOut size={15} /> Sign out
            </button>
          </div>
        </header>

        <main className="patient-content">
          <PatientPortal user={user} token={token} />
        </main>

        <footer className="site-footer">© 2026 MediCare Pro · Patient portal</footer>
      </div>
    )
  }

  if (user.role !== 'superadmin') {
    return (
      <div className="restricted">
        <Brand />
        <div>
          <ShieldCheck size={34} />
          <h2>{roleLabel[user.role] || user.role} workspace</h2>
          <p>
            This release currently includes complete Super Admin management and the Patient account portal.
            Other staff workspaces are planned separately.
          </p>
          <button className="btn primary" onClick={logout}>Sign out</button>
        </div>
      </div>
    )
  }

  const current = modules.find(x => x.key === active)

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        <Brand />
        <div className="nav-label">WORKSPACE</div>

        <button
          className={`nav-link ${active === 'overview' ? 'active' : ''}`}
          onClick={() => { setActive('overview'); setMobileOpen(false) }}
        >
          <LayoutDashboard size={18} /> Overview
        </button>

        <div className="nav-label">HOSPITAL MANAGEMENT</div>

        <nav>
          {modules.map(m => (
            <button
              key={m.key}
              className={`nav-link ${active === m.key ? 'active' : ''}`}
              onClick={() => { setActive(m.key); setMobileOpen(false) }}
            >
              <m.icon size={17} />
              {m.title}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-box">
            <HeartPulse size={19} />
            <b>Care, connected.</b>
            <p>Manage records with clarity and care.</p>
          </div>
          <div className="sidebar-version">MEDICARE PRO · 1.0</div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)}>
            <Menu />
          </button>

          <div className="crumb">
            MediCare Pro <span>/</span> <b>{current?.title || 'Overview'}</b>
          </div>

          <div className="top-user">
            <div className="admin-avatar">{user.name?.[0] || 'A'}</div>
            <div><b>{user.name}</b><small>Super Admin</small></div>
            <button className="icon-button" title="Sign out" onClick={logout}>
              <LogOut size={18} />
            </button>
          </div>
        </header>

        <div className="content-area">
          {notice && (
            <div className="notice">
              <CheckCircle2 size={16} />
              {notice}
              <button onClick={() => setNotice('')}>×</button>
            </div>
          )}

          {current
            ? <AdminCrud key={current.key} module={current} token={token} setNotice={setNotice} />
            : <AdminHome token={token} setActive={setActive} />}
        </div>

        <footer className="site-footer">© 2026 MediCare Pro · Hospital management capstone</footer>
      </main>
    </div>
  )
}