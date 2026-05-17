import React, { useState } from 'react'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useAccount, useBalance, useChainId, useChains } from 'wagmi'

function truncateAddress(address) {
  if (!address) return ''
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

function CopyIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  )
}

function CheckIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function NetworkBadge({ chain }) {
  const colors = {
    1: { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/30', dot: 'bg-blue-400' },
    137: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/30', dot: 'bg-purple-400' },
    10: { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/30', dot: 'bg-red-400' },
    42161: { bg: 'bg-sky-500/10', text: 'text-sky-400', border: 'border-sky-500/30', dot: 'bg-sky-400' },
    8453: { bg: 'bg-indigo-500/10', text: 'text-indigo-400', border: 'border-indigo-500/30', dot: 'bg-indigo-400' },
    11155111: { bg: 'bg-yellow-500/10', text: 'text-yellow-400', border: 'border-yellow-500/30', dot: 'bg-yellow-400' },
  }
  const style = colors[chain?.id] || { bg: 'bg-brand-accent/10', text: 'text-brand-accent-light', border: 'border-brand-accent/30', dot: 'bg-brand-accent-light' }

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${style.bg} ${style.text} ${style.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot} animate-pulse`} />
      {chain?.name || 'Unknown Network'}
    </span>
  )
}

function InfoRow({ label, children }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs uppercase tracking-widest text-brand-muted font-medium">{label}</span>
      <div className="flex items-center gap-2">{children}</div>
    </div>
  )
}

export default function App() {
  const { address, isConnected, connector } = useAccount()
  const chainId = useChainId()
  const chains = useChains()
  const { data: balance, isLoading: balanceLoading } = useBalance({ address })
  const [copied, setCopied] = useState(false)

  const currentChain = chains.find(c => c.id === chainId)

  const handleCopy = () => {
    if (!address) return
    navigator.clipboard.writeText(address).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col">
      {/* Header */}
      <header className="border-b border-brand-border bg-brand-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-accent flex items-center justify-center shadow-glow">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                <line x1="12" y1="12" x2="12" y2="16" />
                <line x1="10" y1="14" x2="14" y2="14" />
              </svg>
            </div>
            <span className="text-brand-text font-semibold text-lg tracking-tight">WalletKit</span>
          </div>
          <ConnectButton />
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-lg">
          {!isConnected ? (
            /* ── Not Connected State ── */
            <div className="text-center flex flex-col items-center gap-6">
              <div className="w-20 h-20 rounded-2xl bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center shadow-glow">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 12V22H4V12" />
                  <path d="M22 7H2v5h20V7z" />
                  <path d="M12 22V7" />
                  <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
                  <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
                </svg>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-brand-text mb-2 tracking-tight">Connect Your Wallet</h1>
                <p className="text-brand-subtext text-base max-w-sm mx-auto leading-relaxed">
                  Connect your EVM-compatible wallet to view your address, network, and balance details.
                </p>
              </div>
              <div className="mt-2 scale-110">
                <ConnectButton label="Connect Wallet" />
              </div>
              <div className="flex flex-wrap justify-center gap-3 mt-4">
                {['Ethereum', 'Polygon', 'Optimism', 'Arbitrum', 'Base'].map(n => (
                  <span key={n} className="text-xs text-brand-muted bg-brand-card border border-brand-border rounded-full px-3 py-1">
                    {n}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            /* ── Connected State ── */
            <div className="flex flex-col gap-4">
              {/* Status pill */}
              <div className="flex justify-center">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-green-400 bg-green-400/10 border border-green-400/20 rounded-full px-4 py-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  Wallet Connected
                </span>
              </div>

              {/* Main card */}
              <div className="bg-brand-card border border-brand-border rounded-2xl shadow-card overflow-hidden">
                {/* Card header */}
                <div className="bg-gradient-to-r from-brand-accent/20 to-purple-900/10 px-6 py-4 border-b border-brand-border flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-brand-accent/20 border border-brand-accent/30 flex items-center justify-center">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 12V22H4V12" />
                        <path d="M22 7H2v5h20V7z" />
                        <path d="M12 22V7" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-brand-muted">Connected via</p>
                      <p className="text-sm font-semibold text-brand-text">{connector?.name || 'Wallet'}</p>
                    </div>
                  </div>
                  <NetworkBadge chain={currentChain} />
                </div>

                {/* Card body */}
                <div className="px-6 py-5 flex flex-col gap-5">
                  {/* Address */}
                  <InfoRow label="Wallet Address">
                    <div className="flex items-center gap-2 bg-brand-bg border border-brand-border rounded-xl px-3 py-2.5 flex-1 min-w-0">
                      <code className="text-brand-accent-light font-mono text-sm flex-1 truncate">
                        {address}
                      </code>
                    </div>
                    <button
                      onClick={handleCopy}
                      title={copied ? 'Copied!' : 'Copy address'}
                      className={`flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-xl border transition-all duration-200 ${
                        copied
                          ? 'bg-green-500/20 border-green-500/40 text-green-400'
                          : 'bg-brand-bg border-brand-border text-brand-muted hover:text-brand-accent-light hover:border-brand-accent/40 hover:bg-brand-accent/10'
                      }`}
                    >
                      {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
                    </button>
                  </InfoRow>

                  {/* Shortened address */}
                  <InfoRow label="Short Address">
                    <span className="font-mono text-base font-semibold text-brand-text tracking-wide">
                      {truncateAddress(address)}
                    </span>
                  </InfoRow>

                  {/* Divider */}
                  <div className="h-px bg-brand-border" />

                  {/* Network */}
                  <InfoRow label="Current Network">
                    <div className="flex items-center gap-3">
                      <NetworkBadge chain={currentChain} />
                      <span className="text-brand-subtext text-sm">Chain ID: <span className="font-mono text-brand-text font-semibold">{chainId}</span></span>
                    </div>
                  </InfoRow>

                  {/* Balance */}
                  <InfoRow label="Native Balance">
                    {balanceLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full border-2 border-brand-accent border-t-transparent animate-spin" />
                        <span className="text-brand-muted text-sm">Loading...</span>
                      </div>
                    ) : balance ? (
                      <span className="text-xl font-bold text-brand-text">
                        {parseFloat(balance.formatted).toFixed(4)}{' '}
                        <span className="text-brand-accent-light font-semibold text-base">{balance.symbol}</span>
                      </span>
                    ) : (
                      <span className="text-brand-muted text-sm">Unable to fetch balance</span>
                    )}
                  </InfoRow>
                </div>

                {/* Card footer */}
                <div className="px-6 py-4 bg-brand-bg/50 border-t border-brand-border flex items-center justify-between">
                  <a
                    href={`https://etherscan.io/address/${address}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-brand-muted hover:text-brand-accent-light transition-colors flex items-center gap-1.5"
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                    View on Etherscan
                  </a>
                  <ConnectButton accountStatus="avatar" chainStatus="icon" showBalance={false} />
                </div>
              </div>

              {/* Network cards */}
              <div className="bg-brand-card border border-brand-border rounded-2xl shadow-card px-6 py-4">
                <p className="text-xs uppercase tracking-widest text-brand-muted font-medium mb-3">Supported Networks</p>
                <div className="grid grid-cols-3 gap-2">
                  {chains.map(chain => {
                    const isActive = chain.id === chainId
                    return (
                      <div
                        key={chain.id}
                        className={`rounded-xl px-3 py-2 border text-center transition-all ${
                          isActive
                            ? 'bg-brand-accent/10 border-brand-accent/40 text-brand-accent-light'
                            : 'bg-brand-bg border-brand-border text-brand-muted hover:border-brand-border'
                        }`}
                      >
                        <p className={`text-xs font-semibold truncate ${isActive ? 'text-brand-accent-light' : 'text-brand-subtext'}`}>
                          {chain.name}
                        </p>
                        {isActive && (
                          <p className="text-xs text-brand-accent-light/60 mt-0.5">Active</p>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-brand-border py-4 text-center">
        <p className="text-brand-muted text-xs">Powered by RainbowKit + Wagmi + Viem</p>
      </footer>
    </div>
  )
}
