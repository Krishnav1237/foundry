import { useCallback, useEffect, useMemo, useState } from 'react'
import { useCurrentAccount, useSuiClient, useSignAndExecuteTransaction } from '@mysten/dapp-kit'
import { Transaction } from '@mysten/sui/transactions'

// Defaults — paste your IDs here or use the inputs in the UI
const DEFAULTS = {
  PACKAGE_ID: '0xf1515229ad3def1c4e2347b1303d8534e042ffc80f0909ede102461b14698338',
  REGISTRY_ID: '0xf389c8028732a65149f047cebf32d9b6261e031e212bf86fc4d7410f7f73d9d9',
  ADMIN_CAP_ID: '0x9dad18fcc5c0b75daa57551f554a753b3cdcc676681483a6469701aec86e8385',
  NFT_ID: '',
}

export default function OnchainDemoPage() {
  const account = useCurrentAccount()
  const client = useSuiClient()
  const { mutateAsync: signAndExecute } = useSignAndExecuteTransaction()

  const [packageId, setPackageId] = useState(DEFAULTS.PACKAGE_ID)
  const [registryId, setRegistryId] = useState(DEFAULTS.REGISTRY_ID)
  const [adminCapId, setAdminCapId] = useState(DEFAULTS.ADMIN_CAP_ID)
  const [nftId, setNftId] = useState(DEFAULTS.NFT_ID)
  const [status, setStatus] = useState('Idle')
  const [level, setLevel] = useState<string | null>(null)

  const structType = useMemo(() => `${packageId}::reputation_nft::ReputationNFT`, [packageId])
  const connected = !!account?.address

  const fetchLevel = useCallback(async (id: string) => {
    if (!id) { setLevel(null); return }
    try {
      const obj = await client.getObject({ id, options: { showContent: true } })
      const fields: any = (obj as any)?.data?.content?.fields
      const current = fields?.level?.toString?.()
      setLevel(current ?? null)
    } catch (e) {
      setLevel(null)
    }
  }, [client])

  useEffect(() => { if (nftId) void fetchLevel(nftId) }, [nftId, fetchLevel])

  const onMint = async () => {
    if (!connected) return
    setStatus('Minting...')
    try {
      const tx = new Transaction()
      tx.moveCall({ target: `${packageId}::reputation_nft::mint`, arguments: [tx.object(registryId)] })
      const res: any = await signAndExecute({ transaction: tx })
      const digest = res?.digest as string | undefined
      if (digest) {
        const txb = await client.getTransactionBlock({ digest, options: { showObjectChanges: true } })
        const created = (txb as any)?.objectChanges?.find((c: any) => c.type === 'created' && c.objectType === structType)
        if (created?.objectId) {
          setNftId(created.objectId)
          await fetchLevel(created.objectId)
        }
      }
      setStatus(`Mint success: ${res?.digest ?? ''}`)
    } catch (e: any) {
      setStatus(`Mint failed: ${e?.message ?? String(e)}`)
    }
  }

  const onFindMyNft = async () => {
    if (!connected) return
    setStatus('Finding your NFT...')
    try {
      const objs = await client.getOwnedObjects({ owner: account!.address, filter: { StructType: structType }, options: { showType: true } })
      const first = (objs as any)?.data?.[0]?.data?.objectId
      if (first) {
        setNftId(first)
        await fetchLevel(first)
        setStatus(`Found NFT: ${first}`)
      } else {
        setStatus('No ReputationNFT found.')
      }
    } catch (e: any) {
      setStatus(`Search failed: ${e?.message ?? String(e)}`)
    }
  }

  const onUpgrade = async () => {
    if (!connected || !nftId) return
    setStatus('Upgrading...')
    try {
      const tx = new Transaction()
      tx.moveCall({ target: `${packageId}::reputation_nft::upgrade`, arguments: [tx.object(adminCapId), tx.object(nftId)] })
      const res: any = await signAndExecute({ transaction: tx })
      await fetchLevel(nftId)
      setStatus(`Upgrade success: ${res?.digest ?? ''}`)
    } catch (e: any) {
      setStatus(`Upgrade failed: ${e?.message ?? String(e)}`)
    }
  }

  return (
      <div style={{ padding: 24 }}>
        <h2>On-chain Demo: ReputationNFT</h2>
        <p style={{ opacity: 0.7 }}>Connect your wallet from the top-right, paste your IDs, then Mint and Upgrade.</p>

        <div style={{ display: 'grid', gap: 8, maxWidth: 840, marginTop: 16 }}>
          <label>PACKAGE_ID
            <input value={packageId} onChange={(e) => setPackageId(e.target.value)} style={{ width: '100%' }} />
          </label>
          <label>REGISTRY_ID (shared)
            <input value={registryId} onChange={(e) => setRegistryId(e.target.value)} style={{ width: '100%' }} />
          </label>
          <label>ADMIN_CAP_ID
            <input value={adminCapId} onChange={(e) => setAdminCapId(e.target.value)} style={{ width: '100%' }} />
          </label>
          <label>NFT_ID
            <input value={nftId} onChange={(e) => setNftId(e.target.value)} style={{ width: '100%' }} />
          </label>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
          <button onClick={onMint} disabled={!connected}>Mint</button>
          <button onClick={onFindMyNft} disabled={!connected}>Find My NFT</button>
          <button onClick={() => fetchLevel(nftId)} disabled={!connected || !nftId}>Refresh Level</button>
          <button onClick={onUpgrade} disabled={!connected || !nftId}>Upgrade</button>
        </div>

        <div style={{ marginTop: 12 }}>
          <strong>Status:</strong> {status}
        </div>
        <div style={{ marginTop: 8 }}>
          <strong>Level:</strong> {level ?? 'N/A'}
        </div>
      </div>
  )
}