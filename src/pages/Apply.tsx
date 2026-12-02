import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import type { ChangeEvent, FocusEvent, SubmitEvent } from 'react'
import { calculateLeaveDays } from '../utils/date'
import { applyLeave } from '../features/leaves/leavesSlice'
import { selectLeaveBalance } from '../features/leaves/leaveSelectors'
import LeaveForm from '../components/LeaveForm.tsx'
import type { ApplyFormData,ApplyErrorKey,ApplyErrors } from '../types/leaveForm'


const Apply = () => {
    const navigate = useNavigate()
    const dispatch = useAppDispatch()
    const leaves = useAppSelector((state) => state.leaves.items)
    const leaveTypes = useAppSelector((state) => state.leaves.leaveTypes)
    const balances = useAppSelector(selectLeaveBalance)
    const [formData, setFormData] = useState<ApplyFormData>({
        type: '',
        from: '',
        to: '',
        reason: '',
    });
    const [isSaving, setIsSaving] = useState(false);
    const [formError, setFormError] = useState('')
    const [errors, setErrors] = useState<ApplyErrors>({})

    const selectedLeaveType = leaveTypes.find((leaveType) => leaveType.id === formData.type)
    const selectedBalance = formData.type ? balances[formData.type] : undefined
    const calculatedDays = formData.from && formData.to && formData.to >= formData.from
        ? calculateLeaveDays(formData.from, formData.to)
        : null

    const validateForm = (form: ApplyFormData): ApplyErrors => {
        const nextErrors: ApplyErrors = {}
        const leaveType = leaveTypes.find((item) => item.id === form.type)
        const balance = form.type ? balances[form.type] : undefined
        if (!form.type.trim()) {
            nextErrors.type = 'Please select a leave type.'
        } else if (!leaveType) {
            nextErrors.type = 'Please select a valid leave type.'
        }

        if (!form.from) {
            nextErrors.from = 'Please select a start date.'
        } else {
            const today = new Date()
            today.setHours(0, 0, 0, 0)

            if (new Date(`${form.from}T00:00:00`) < today) {
                nextErrors.from = 'The start date cannot be in the past.'
            }
        }

        if (!form.to) {
            nextErrors.to = 'Please select an end date.'
        } else if (form.from && form.to < form.from) {
            nextErrors.to = 'The end date cannot be before the start date.'
        }

        if (form.reason.trim().length < 10) {
            nextErrors.reason = 'Reason must be at least 10 characters.'
        }

        if (form.from && form.to && form.to >= form.from) {
            const requestedDays = calculateLeaveDays(form.from, form.to)

            if (balance && requestedDays > balance.left) {
                nextErrors.days = `Only ${balance.left} days remain for ${form.type} leave.`
            }

            const overlapsExistingLeave = leaves.some((leave) =>
                ['Pending', 'Approved'].includes(leave.status) &&
                form.from <= leave.to &&
                form.to >= leave.from
            )

            if (overlapsExistingLeave) {
                nextErrors.overlap = 'These dates overlap with an existing pending or approved leave.'
            }
        }

        return nextErrors
    }

    const onFormChange = (event: ChangeEvent<HTMLSelectElement | HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = event.target
        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }))
        setErrors((previousErrors) => {
            const nextErrors = { ...previousErrors }
            let fieldsToClear: ApplyErrorKey[]
            if (name === 'from' || name === 'to') {
                fieldsToClear = ['from', 'to', 'days', 'overlap']
            } else if (name === 'type') {
                fieldsToClear = ['type', 'days']
            } else if (name === 'reason') {
                fieldsToClear = ['reason']
            } else {
                fieldsToClear = []
            }
            fieldsToClear.forEach((field) => delete nextErrors[field])
            return nextErrors
        })
        setFormError('')
    }

    const onFieldBlur = (event: FocusEvent<HTMLSelectElement | HTMLInputElement | HTMLTextAreaElement>) => {
        const { name } = event.target
        const validationErrors = validateForm(formData)
        let fieldsToUpdate: ApplyErrorKey[]
        if (name === 'from' || name === 'to') {
            fieldsToUpdate = ['from', 'to', 'days', 'overlap']
        } else if (name === 'type') {
            fieldsToUpdate = ['type', 'days']
        } else if (name === 'reason') {
            fieldsToUpdate = ['reason']
        } else {
            fieldsToUpdate = []
        }

        setErrors((previousErrors) => {
            const nextErrors = { ...previousErrors }
            fieldsToUpdate.forEach((field) => {
                if (validationErrors[field]) {
                    nextErrors[field] = validationErrors[field]
                } else {
                    delete nextErrors[field]
                }
            })
            return nextErrors
        })
    }

    const handleFormSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()

        const reason = formData.reason.trim()

        const validationErrors = validateForm(formData)
        setErrors(validationErrors)
        if (Object.keys(validationErrors).length > 0) {
            return
        }
        if (!selectedLeaveType) {
            setErrors({ ...validationErrors, type: 'Please select a valid leave type.' })
            return
        }
        setFormError('')

        const newLeave = {
            type: selectedLeaveType.id,
            from: formData.from,
            to: formData.to,
            days: calculateLeaveDays(formData.from, formData.to),
            reason,
        }
        setIsSaving(true);
        try {
            await dispatch(applyLeave(newLeave)).unwrap()
            setFormError('')
            setFormData({
                type: '',
                from: '',
                to: '',
                reason: '',
            })
            navigate('/history')
            setErrors({})
        } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            setFormError(`Failed to add leave: ${message}`)
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <main className="mx-auto mt-7 mb-14 w-[calc(100%-64px)] max-w-[1080px] max-[641px]:mt-7 max-[641px]:w-[calc(100%-40px)] max-[391px]:w-[calc(100%-32px)]">
            <LeaveForm
                leaveTypes={leaveTypes}
                formData={formData}
                formError={formError}
                errors={errors}
                onFormChange={onFormChange}
                onFieldBlur={onFieldBlur}
                handleFormSubmit={handleFormSubmit}
                calculatedDays={calculatedDays}
                daysLeft={selectedBalance?.left}
                isSaving={isSaving}
            />
        </main>
    )
}

export default Apply
