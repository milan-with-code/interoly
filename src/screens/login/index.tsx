import React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Mail } from 'lucide-react'

const LoginScreen = () => {
    return (
        <React.Fragment>
            <div className='mb-6'>
                <h2 className='headingH4 text-[var(--text-primary)] pb-3'>Forgot Password</h2>
                <p className='largeRegular text-[var(--text-secondary)]'>Enter your email for instruction.</p>
            </div>
            <div>
                <Label htmlFor="email" className='mb-1 smallMedium'>Email</Label>
                <Input
                    placeholder='Enter your email'
                    className='text-[var(--text-secondary)]'
                    leftIcon={<Mail color='#707371' size={18} />} />
            </div>
            <Button variant="gradient" className='w-full my-6'>Large Gradient</Button>
            <Button variant="light" className='w-full'>Back to Sign In</Button>
        </React.Fragment>
    )
}

export default LoginScreen
