import QRCodeGenerator from '@components/qr/generator'
import { PageContainer } from 'uibee/components'

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params

    return (
        <PageContainer title='QR Code'>
            <div className='flex min-h-[60vh] flex-col items-center justify-center gap-8'>
                <div className='space-y-2 text-center'>
                    <h2 className='text-login-100 text-xl font-semibold'>Scan to Check Submission</h2>
                </div>

                <div className='p-8'>{id && <QRCodeGenerator data={id} size={300} />}</div>

                <div className='card w-full max-w-xs p-4'>
                    <p className='text-login-100 text-center font-mono text-xs break-all'>{id}</p>
                </div>
            </div>
        </PageContainer>
    )
}
