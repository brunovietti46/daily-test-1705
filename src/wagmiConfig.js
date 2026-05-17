import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import {
  mainnet,
  polygon,
  optimism,
  arbitrum,
  base,
  sepolia,
} from 'wagmi/chains'

export const config = getDefaultConfig({
  appName: 'Wallet Connect App',
  projectId: 'b56e18d47c72ab683b10814fe9495694',
  chains: [mainnet, polygon, optimism, arbitrum, base, sepolia],
  ssr: false,
})
