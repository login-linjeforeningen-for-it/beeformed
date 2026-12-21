import { Alert, PageContainer } from 'uibee/components'
import { getUser, getForms, getUserSubmissions } from '@utils/api/server'
import { FilePlus, Files, FileText, User as UserIcon, Calendar, Mail } from 'lucide-react'
import Link from 'next/link'
import { formatDateTime } from '@utils/dateTime'
import Confirm from '@components/button/confirm'
import React from 'react'

export default async function Page() {
    const userPromise = getUser()
    const formsPromise = getForms({ limit: 1 })
    const submissionsPromise = getUserSubmissions({ limit: 1 })

    let user
    let forms
    let submissions

    try {
        ;[user, forms, submissions] = (await Promise.all([userPromise, formsPromise, submissionsPromise])) as [any, any, any] // eslint-disable-line @typescript-eslint/no-explicit-any
    } catch {
        return (
            <PageContainer title='Profile'>
                <div className='mx-auto w-full max-w-3xl'>
                    <Alert variant='warning'>
                        <p className='font-semibold'>User not found</p>
                        <p className='text-sm'>Please try logging in again.</p>
                    </Alert>
                </div>
            </PageContainer>
        )
    }

    const formCount = forms && forms.total ? forms.total : 0
    const submissionCount = submissions && submissions.total ? submissions.total : 0
    const userInitials = user.name
        ? user.name
              .split(' ')
              .map((n: string) => n[0])
              .join('')
              .substring(0, 2)
              .toUpperCase()
        : user.email
          ? user.email.substring(0, 2).toUpperCase()
          : '??'

    return (
        <PageContainer title='Profile'>
            <div className='animate-in fade-in slide-in-from-bottom-4 mx-auto w-full max-w-5xl space-y-8 duration-700'>
                <div
                    className={`border-login-500 bg-login-600 relative flex flex-col items-center gap-8 overflow-hidden rounded-3xl border p-6 md:flex-row md:items-start md:p-10`}
                >
                    <div
                        className={`bg-login-500/5 pointer-events-none absolute top-0 right-0 size-64 translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl`}
                    />

                    <div className='group relative'>
                        <div
                            className={`from-login-500 to-login-600 ring-login-800 flex size-24 items-center justify-center rounded-full bg-linear-to-br text-3xl font-bold text-white shadow-xl ring-4 transition-transform duration-300 group-hover:scale-105 md:size-32 md:text-5xl`}
                        >
                            {userInitials}
                        </div>
                    </div>

                    <div className='z-10 flex flex-1 flex-col items-center text-center md:items-start md:text-left'>
                        <h2 className='text-login-50 text-3xl font-bold tracking-tight md:text-4xl'>{user.name || 'Anonymous User'}</h2>
                        <div className='text-login-100 mt-3 flex flex-wrap justify-center gap-x-6 gap-y-2 md:justify-start'>
                            <div className='border-login-500 bg-login-700 flex items-center gap-2 rounded-full border px-3 py-1'>
                                <Mail className='text-login-200 size-4' />
                                <span className='text-sm'>{user.email}</span>
                            </div>
                            <div className='border-login-500 bg-login-700 flex items-center gap-2 rounded-full border px-3 py-1'>
                                <Calendar className='text-login-200 size-4' />
                                <span className='text-sm'>Joined {formatDateTime(user.created_at)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='grid grid-cols-1 gap-5 md:grid-cols-3'>
                    <Widget href='/forms/create' title='Create Form' description='Start a new data collection project' Icon={FilePlus} />

                    <Widget
                        href='/forms'
                        title='My Forms'
                        description={
                            formCount != 0
                                ? `Manage your ${formCount} existing ${formCount == 1 ? 'form' : 'forms'}`
                                : 'You have no forms yet.'
                        }
                        Icon={Files}
                    />

                    <Widget
                        href='/submissions'
                        title='Submissions'
                        description={
                            submissionCount != 0
                                ? `Analyze ${submissionCount} ${submissionCount == 1 ? 'submission' : 'submissions'}`
                                : 'You have no submissions yet.'
                        }
                        Icon={FileText}
                    />
                </div>

                <div className='border-login-500 mt-12 border-t pt-8'>
                    <h3 className='text-login-50 mb-6 flex items-center gap-2 text-xl font-semibold'>
                        <UserIcon className='text-login-200 size-5' />
                        Account Settings
                    </h3>

                    <div className='card p-6'>
                        <div className='flex flex-col justify-between gap-4 md:flex-row md:items-center'>
                            <div>
                                <h4 className='text-login-50 font-medium'>Delete Account</h4>
                                <p className='text-login-100 mt-1 text-sm'>Permanently remove your account and all of your content.</p>
                                <p className='text-login-200 mt-2 text-xs'>
                                    Accounts inactive for more than 6 months are automatically deleted.
                                </p>
                            </div>
                            <Confirm />
                        </div>
                    </div>
                </div>
            </div>
        </PageContainer>
    )
}

type WidgetProps = {
    href: string
    title: string
    description: string
    Icon: React.ComponentType<{ className?: string }>
}

function Widget({ href, title, description, Icon }: WidgetProps) {
    return (
        <Link
            href={href}
            className={`group border-login-500 bg-login-600 hover:border-login-400 relative block size-full min-h-40 overflow-hidden rounded-2xl border p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
        >
            <div
                className={`absolute top-0 right-0 transform p-4 opacity-5 transition-opacity duration-500 group-hover:scale-110 group-hover:opacity-10`}
            >
                <Icon className='text-login-50 size-20' />
            </div>
            <div className='relative z-10 flex h-full flex-col justify-between'>
                <div className='bg-login-500 group-hover:bg-login-400 w-fit rounded-xl p-3 transition-colors'>
                    <Icon className='text-login-100 group-hover:text-login-50 size-6' />
                </div>
                <div>
                    <h3 className='text-login-50 mb-1 text-xl font-bold'>{title}</h3>
                    <p className='text-login-100 text-sm font-medium transition-colors group-hover:text-white'>{description}</p>
                </div>
            </div>
        </Link>
    )
}
