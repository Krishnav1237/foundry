import { useState } from 'react'
import { useCurrentAccount, useSignAndExecuteTransaction } from '@mysten/dapp-kit'
import { Transaction } from '@mysten/sui/transactions'
import './AdminAllowancePage.css'

const DEFAULTS = {
  PACKAGE_ID: '0x73d47a9a86beed8f2dc0b7ca099b10de9ab3e34cd803de8d7a597392fc66f141',
  REGISTRY_ID: '0xda11aa8f938097178110ea28c370ded74e9725962afd12dbfcab504c5127f145',
  EVENT_REGISTRY_ID: '0x0e1c9198036cbaec7e1c6a6a57e675ac05d4da77772dc79558966f0c3233e3f5',
  ADMIN_CAP_ID: '0x0a352bfd78a03bce923b46baabbbba74046262b2113f083cd5369b57de5b7890',
}

export default function AdminAllowancePage() {
  const account = useCurrentAccount()
  const { mutateAsync: signAndExecute } = useSignAndExecuteTransaction()

  const [packageId, setPackageId] = useState(DEFAULTS.PACKAGE_ID)
  const [registryId, setRegistryId] = useState(DEFAULTS.REGISTRY_ID)
  const [eventRegistryId, setEventRegistryId] = useState(DEFAULTS.EVENT_REGISTRY_ID)
  const [adminCapId, setAdminCapId] = useState(DEFAULTS.ADMIN_CAP_ID)
  const [userAddr, setUserAddr] = useState('')
  const [eventId, setEventId] = useState<number | ''>('')
  const [status, setStatus] = useState('Idle')

  const connected = !!account?.address

  const onMarkAttendance = async () => {
    if (!connected || !adminCapId || !registryId || !eventRegistryId || userAddr === '' || eventId === '') return
    setStatus('Marking attendance...')
    try {
      const tx = new Transaction()
      tx.moveCall({
        target: `${packageId}::event_attendance::mark_attendance`,
        arguments: [
          tx.object(adminCapId),
          tx.object(eventRegistryId),
          tx.object(registryId),
          tx.pure.u64(BigInt(eventId as number)),
          tx.pure.address(userAddr),
        ],
      })
      const res: any = await signAndExecute({ transaction: tx })
      setStatus(`Marked: ${res?.digest ?? ''}`)
    } catch (e: any) {
      setStatus(`Mark failed: ${e?.message ?? String(e)}`)
    }
  }

  const onFinalizeEvent = async () => {
    if (!connected || !adminCapId || !registryId || !eventRegistryId || eventId === '') return
    setStatus('Finalizing event...')
    try {
      const tx = new Transaction()
      tx.moveCall({
        target: `${packageId}::event_attendance::finalize_event`,
        arguments: [
          tx.object(adminCapId),
          tx.object(eventRegistryId),
          tx.object(registryId),
          tx.pure.u64(BigInt(eventId as number)),
        ],
      })
      const res: any = await signAndExecute({ transaction: tx })
      setStatus(`Finalized: ${res?.digest ?? ''}`)
    } catch (e: any) {
      setStatus(`Finalize failed: ${e?.message ?? String(e)}`)
    }
  }

  const onAdminRegister = async () => {
    if (!connected || !adminCapId || !registryId || userAddr === '') return
    setStatus('Admin registering user...')
    try {
      const tx = new Transaction()
      tx.moveCall({
        target: `${packageId}::reputation_registry::admin_register`,
        arguments: [tx.object(adminCapId), tx.object(registryId), tx.pure.address(userAddr)],
      })
      const res: any = await signAndExecute({ transaction: tx })
      setStatus(`Registered: ${res?.digest ?? ''}`)
    } catch (e: any) {
      setStatus(`Admin register failed: ${e?.message ?? String(e)}`)
    }
  }

  const onAdminBumpLevel = async () => {
    if (!connected || !adminCapId || !registryId || userAddr === '') return
    setStatus('Bumping level...')
    try {
      const tx = new Transaction()
      tx.moveCall({
        target: `${packageId}::reputation_registry::admin_bump_level`,
        arguments: [tx.object(adminCapId), tx.object(registryId), tx.pure.address(userAddr)],
      })
      const res: any = await signAndExecute({ transaction: tx })
      setStatus(`Level bumped: ${res?.digest ?? ''}`)
    } catch (e: any) {
      setStatus(`Bump failed: ${e?.message ?? String(e)}`)
    }
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="container">
          <h1>Admin Panel</h1>
          <p>Connect the admin wallet (AdminCap owner) to manage events and reputation.</p>
        </div>
      </div>

      <section className="page-section">
        <div className="container">
          <div className="card" style={{ marginBottom: 16 }}>
            <h2 className="section-title">Configuration</h2>
            <div className="form-grid">
              <label className="field">
                <span className="label">PACKAGE_ID</span>
                <input className="input" value={packageId} onChange={(e) => setPackageId(e.target.value)} />
              </label>
              <label className="field">
                <span className="label">REGISTRY_ID (shared)</span>
                <input className="input" value={registryId} onChange={(e) => setRegistryId(e.target.value)} />
              </label>
              <label className="field">
                <span className="label">EVENT_REGISTRY_ID (shared)</span>
                <input className="input" value={eventRegistryId} onChange={(e) => setEventRegistryId(e.target.value)} />
              </label>
              <label className="field">
                <span className="label">ADMIN_CAP_ID</span>
                <input className="input" value={adminCapId} onChange={(e) => setAdminCapId(e.target.value)} />
              </label>
              <label className="field">
                <span className="label">USER ADDRESS (0x...)</span>
                <input className="input" value={userAddr} onChange={(e) => setUserAddr(e.target.value)} placeholder="0x..." />
              </label>
              <label className="field">
                <span className="label">EVENT_ID (u64)</span>
                <input className="input" type="number" min={0} value={eventId} onChange={(e) => setEventId(e.target.value === '' ? '' : Number(e.target.value))} />
              </label>
            </div>
          </div>

          <div className="columns">
            <section className="card">
              <h2 className="section-title">Event Attendance</h2>
              <div className="actions">
                <button className="btn btn-primary" onClick={onMarkAttendance} disabled={!connected}>Mark attendance (+10)</button>
                <button className="btn btn-secondary" onClick={onFinalizeEvent} disabled={!connected}>Finalize event (-5 for no-shows)</button>
              </div>
            </section>

            <section className="card">
              <h2 className="section-title">Reputation Registry</h2>
              <div className="actions">
                <button className="btn btn-primary" onClick={onAdminRegister} disabled={!connected}>Admin register user</button>
                <button className="btn btn-secondary" onClick={onAdminBumpLevel} disabled={!connected}>Bump level</button>
              </div>
            </section>
          </div>

          <div className="status-bar" aria-live="polite">
            <strong>Status:</strong> <span style={{ marginLeft: 6 }}>{status}</span>
          </div>
        </div>
      </section>
    </div>
  )
}
