import { useCallback, useEffect, useState } from 'react'
import { useCurrentAccount, useSuiClient, useSignAndExecuteTransaction } from '@mysten/dapp-kit'
import { Transaction } from '@mysten/sui/transactions'
import './UserReputationPage.css'

const DEFAULTS = {
  PACKAGE_ID: '0x73d47a9a86beed8f2dc0b7ca099b10de9ab3e34cd803de8d7a597392fc66f141',
  REGISTRY_ID: '0xda11aa8f938097178110ea28c370ded74e9725962afd12dbfcab504c5127f145',
  EVENT_REGISTRY_ID: '0x0e1c9198036cbaec7e1c6a6a57e675ac05d4da77772dc79558966f0c3233e3f5',
}

export default function UserReputationPage() {
  const account = useCurrentAccount()
  const client = useSuiClient()
  const { mutateAsync: signAndExecute } = useSignAndExecuteTransaction()

  const [packageId, setPackageId] = useState(DEFAULTS.PACKAGE_ID)
  const [registryId, setRegistryId] = useState(DEFAULTS.REGISTRY_ID)
  const [eventRegistryId, setEventRegistryId] = useState(DEFAULTS.EVENT_REGISTRY_ID)
  const [eventId, setEventId] = useState<number | ''>('')
  const [status, setStatus] = useState('Idle')
  const [level, setLevel] = useState<string | null>(null)
  const [points, setPoints] = useState<string | null>(null)

  const connected = !!account?.address

  // Read reputation via dynamic field under reg.reputations
  const fetchReputation = useCallback(async () => {
    if (!registryId || !account?.address) { setLevel(null); setPoints(null); return }
    try {
      // Get registry to find the reputations table id
      const regObj = await client.getObject({ id: registryId, options: { showContent: true } })
      const reputationsTableId: string | undefined = (regObj as any)?.data?.content?.fields?.reputations?.fields?.id?.id
      if (!reputationsTableId) { setLevel(null); setPoints(null); return }
      // Lookup dynamic field by address key
      const df = await client.getDynamicFieldObject({ parentId: reputationsTableId, name: { type: 'address', value: account.address } })
      const valueFields = (df as any)?.data?.content?.fields?.value?.fields
      const lvl = valueFields?.level?.toString?.()
      const pts = valueFields?.points?.toString?.()
      setLevel(lvl ?? null)
      setPoints(pts ?? null)
    } catch (_) {
      setLevel(null); setPoints(null)
    }
  }, [client, registryId, account?.address])

  useEffect(() => { void fetchReputation() }, [fetchReputation])

  const onRegister = async () => {
    if (!connected || !registryId) return
    setStatus('Registering...')
    try {
      const tx = new Transaction()
      tx.moveCall({ target: `${packageId}::reputation_registry::register_user`, arguments: [tx.object(registryId)] })
      const res: any = await signAndExecute({ transaction: tx })
      await fetchReputation()
      setStatus(`Registered: ${res?.digest ?? ''}`)
    } catch (e: any) {
      setStatus(`Register failed: ${e?.message ?? String(e)}`)
    }
  }

  const onRSVP = async () => {
    if (!connected || !eventRegistryId || eventId === '') return
    setStatus('RSVPing...')
    try {
      const tx = new Transaction()
      tx.moveCall({ target: `${packageId}::event_attendance::rsvp`, arguments: [tx.object(eventRegistryId), tx.pure.u64(BigInt(eventId as number))] })
      const res: any = await signAndExecute({ transaction: tx })
      setStatus(`RSVP success: ${res?.digest ?? ''}`)
    } catch (e: any) {
      setStatus(`RSVP failed: ${e?.message ?? String(e)}`)
    }
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="container">
          <h1>User & Reputation</h1>
          <p>Register your wallet, view your reputation, and RSVP to events on Sui.</p>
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
                <span className="label">EVENT_ID (u64)</span>
                <input className="input" type="number" min={0} value={eventId} onChange={(e) => setEventId(e.target.value === '' ? '' : Number(e.target.value))} />
              </label>
            </div>
          </div>

          <div className="columns">
            <section className="card">
              <h2 className="section-title">Reputation</h2>
              <div className="actions">
                <button type="button" className="btn btn-primary" onClick={onRegister} disabled={!connected}>Register</button>
                <button type="button" className="btn btn-secondary" onClick={() => fetchReputation()} disabled={!connected}>Refresh Reputation</button>
              </div>
              <div className="metrics">
                <div className="metric">
                  <span className="metric-label">Level</span>
                  <span className="metric-value">{level ?? '—'}</span>
                </div>
                <div className="metric">
                  <span className="metric-label">Points</span>
                  <span className="metric-value">{points ?? '—'}</span>
                </div>
              </div>
            </section>

            <section className="card">
              <h2 className="section-title">Event RSVP</h2>
              <div className="actions">
                <button type="button" className="btn btn-primary" onClick={onRSVP} disabled={!connected}>RSVP</button>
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
