import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { calculateLeaveDays } from '../data'
import { useLeaves } from '../context/LeaveContext'
import { useLeaveBalance } from '../hooks/useLeaveBalance'
import LeaveForm from '../components/LeaveForm'

const Apply = () => {
    const navigate = useNavigate()
    const { leaves, leaveTypes, applyLeave } = useLeaves()
    const { balances } = useLeaveBalance(leaves, leaveTypes)
    const [formData, setFormData] = useState({
        type: '',
        from: '',
        to: '',
        reason: '',
    });
    const [isSaving, setIsSaving] = useState(false);
    const [formError, setFormError] = useState('')
    const [errors, setErrors] = useState({})
    const selectedLeaveType = leaveTypes.find((leaveType) => leaveType.name === formData.type)
    const selectedBalance = balances.find((balance) => balance.id === selectedLeaveType?.id)
    const calculatedDays = formData.from && formData.to && formData.to >= formData.from
        ? calculateLeaveDays(formData.from, formData.to)
        : null

    const validateForm = (form) => {
        const nextErrors = {}
        const leaveType = leaveTypes.find((item) => item.name === form.type)
        const balance = balances.find((item) => item.id === leaveType?.id)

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

            if (balance && requestedDays > balance.daysLeft) {
                nextErrors.days = `Only ${balance.daysLeft} days remain for ${form.type} leave.`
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

    const onFormChange = (event) => {
        const { name, value } = event.target
        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }))
        setErrors((previousErrors) => {
            const nextErrors = { ...previousErrors }
            const fieldsToClear = name === 'from' || name === 'to'
                ? ['from', 'to', 'days', 'overlap']
                : name === 'type'
                    ? ['type', 'days']
                    : [name]
            fieldsToClear.forEach((field) => delete nextErrors[field])
            return nextErrors
        })
        setFormError('')
    }

    const onFieldBlur = (event) => {
        const { name } = event.target
        const validationErrors = validateForm(formData)
        const fieldsToUpdate = name === 'from' || name === 'to'
            ? ['from', 'to', 'days', 'overlap']
            : name === 'type'
                ? ['type', 'days']
                : [name]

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

    const handleFormSubmit = async (event) => {
        event.preventDefault()

        const reason = formData.reason.trim()

        const validationErrors = validateForm(formData)
        setErrors(validationErrors)
        if (Object.keys(validationErrors).length > 0) {
            return
        }
        setFormError('')

        const newLeave = {
            id: Math.max(0, ...leaves.map((leave) => Number(leave.id))) + 1,
            type: formData.type,
            from: formData.from,
            to: formData.to,
            days: calculateLeaveDays(formData.from, formData.to),
            reason,
            status: 'Pending',
        }
        setIsSaving(true);
        try {
            await applyLeave(newLeave)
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
            setFormError(`Failed to add leave: ${error.message}`)
        }finally {
            setIsSaving(false);
        }
    }

    return (
        <main className="mx-auto mt-7 mb-14 w-[calc(100%-64px)] max-w-[1080px] max-[641px]:mt-7 max-[641px]:w-[calc(100%-40px)] max-[391px]:w-[calc(100%-32px)]">
            <LeaveForm
                formData={formData}
                formError={formError}
                errors={errors}
                onFormChange={onFormChange}
                onFieldBlur={onFieldBlur}
                handleFormSubmit={handleFormSubmit}
                calculatedDays={calculatedDays}
                daysLeft={selectedBalance?.daysLeft}
                isSaving={isSaving}
            />
        </main>
    )
}

export default Apply
