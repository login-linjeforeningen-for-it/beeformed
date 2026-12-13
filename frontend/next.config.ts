import type { NextConfig } from 'next'
import { envLoad } from 'utilbee'

envLoad({ path: '../.env' })

const nextConfig: NextConfig = {
    experimental: {
        authInterrupts: true,
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'cdn.login.no',
                port: '',
                pathname: '/**',
                search: '',
            },
            {
                protocol: 'https',
                hostname: 'tekkom-cdn.s3.de.io.cloud.ovh.net',
                port: '',
                pathname: '/**',
                search: '',
            }
        ],
    },
    output: 'standalone'
}

export default nextConfig
