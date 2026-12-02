import type { ChangeEvent,FocusEvent,SubmitEvent } from "react"
import type { LeaveType } from "../types/leave"
import type { ApplyFormData,ApplyErrors } from "../types/leaveForm"

const formControlClasses = "h-[41px] w-full min-w-0 rounded-lg border border-[#cfd4e7] bg-white px-3 text-[13px] text-[#171717] focus:border-[#4939d2] focus:outline-2 focus:outline-[#4939d2]/15 aria-invalid:border-[#b42318] aria-invalid:focus:border-[#b42318] max-[641px]:h-14 max-[641px]:rounded-xl max-[641px]:px-4 max-[641px]:text-[17px] max-[391px]:h-[50px] max-[391px]:text-[15px]"
const textareaClasses = "h-[77px] w-full min-w-0 resize-y rounded-lg border border-[#cfd4e7] bg-white px-3 py-[10px] text-[13px] text-[#171717] focus:border-[#4939d2] focus:outline-2 focus:outline-[#4939d2]/15 aria-invalid:border-[#b42318] aria-invalid:focus:border-[#b42318] max-[641px]:h-[110px] max-[641px]:rounded-xl max-[641px]:px-4 max-[641px]:py-[14px] max-[641px]:text-[17px] max-[391px]:h-[95px] max-[391px]:text-[15px]"
const fieldClass = "flex min-w-0 flex-col gap-[7px] max-[641px]:gap-[10px]"
const labelClass = "text-[11px] text-[#74799a] max-[641px]:text-[16px]"
const errorClass = "text-[12px] leading-[normal] text-[#b42318]"
const panelClass = "min-w-0 rounded-xl border border-[#dfe3f1] bg-white p-[22px] max-[641px]:rounded-[18px] max-[641px]:p-6 max-[391px]:p-[18px]"

interface LeaveFormProps{
    leaveTypes:LeaveType[],
    formData:ApplyFormData,
    formError:string,
    errors:ApplyErrors,
    onFormChange: (event: ChangeEvent<HTMLSelectElement | HTMLInputElement | HTMLTextAreaElement>) => void,
    onFieldBlur: (event: FocusEvent<HTMLSelectElement | HTMLInputElement | HTMLTextAreaElement>) => void,
    handleFormSubmit: (event: SubmitEvent<HTMLFormElement>) => void | Promise<void>;
    calculatedDays:number|null,
    daysLeft:number|undefined,
    isSaving:boolean
}

const LeaveForm = ({
    leaveTypes,
    formData,
    formError,
    errors,
    onFormChange,
    onFieldBlur,
    handleFormSubmit,
    calculatedDays,
    daysLeft,
    isSaving
}:LeaveFormProps) => {
    return (
        <form className={`${panelClass} mx-auto w-full max-w-[640px] flex flex-col gap-[14px] max-[641px]:gap-5`} onSubmit={handleFormSubmit} noValidate>
            <h2 className="mb-px text-[16px] leading-[normal] font-bold max-[641px]:mb-[2px] max-[641px]:text-[24px]">Apply leave</h2>
            <div className={fieldClass}>
                <label className={labelClass} htmlFor="leave-type">Leave type</label>
                <select
                    className={formControlClasses}
                    id="leave-type"
                    name="type"
                    value={formData.type}
                    onChange={onFormChange}
                    onBlur={onFieldBlur}
                    aria-invalid={Boolean(errors.type || errors.days)}
                    aria-describedby={[
                        errors.type && "leave-type-error",
                        errors.days && "leave-days-error",
                    ].filter(Boolean).join(" ") || undefined}
                >
                    <option value="">Select Leave Type</option>
                    {leaveTypes.map((leaveType) => (
                        <option key={leaveType.id} value={leaveType.id}>
                            {leaveType.name} leave
                        </option>
                    ))}
                </select>
                {errors.type && <p className={errorClass} id="leave-type-error">{errors.type}</p>}
            </div>
            <div className="grid grid-cols-2 gap-[10px]">
                <div className={fieldClass}>
                    <label className={labelClass} htmlFor="leave-from">From</label>
                    <input
                        className={formControlClasses}
                        id="leave-from"
                        type="date"
                        name="from"
                        value={formData.from}
                        onChange={onFormChange}
                        onBlur={onFieldBlur}
                        aria-invalid={Boolean(errors.from || errors.days || errors.overlap)}
                        aria-describedby={[
                            errors.from && "leave-from-error",
                            errors.days && "leave-days-error",
                            errors.overlap && "leave-overlap-error",
                        ].filter(Boolean).join(" ") || undefined}
                        required
                    />
                    {errors.from && <p className={errorClass} id="leave-from-error">{errors.from}</p>}
                </div>
                <div className={fieldClass}>
                    <label className={labelClass} htmlFor="leave-to">To</label>
                    <input
                        className={formControlClasses}
                        id="leave-to"
                        type="date"
                        name="to"
                        value={formData.to}
                        onChange={onFormChange}
                        onBlur={onFieldBlur}
                        aria-invalid={Boolean(errors.to || errors.days || errors.overlap)}
                        aria-describedby={[
                            errors.to && "leave-to-error",
                            errors.days && "leave-days-error",
                            errors.overlap && "leave-overlap-error",
                        ].filter(Boolean).join(" ") || undefined}
                        required
                    />
                    {errors.to && <p className={errorClass} id="leave-to-error">{errors.to}</p>}
                </div>
            </div>
            <div className="flex flex-col gap-[6px]" aria-live="polite">
                {calculatedDays !== null && (
                    <p className="text-[12px] leading-[normal] text-[#74799a]">
                        Calculated: {calculatedDays} {calculatedDays === 1 ? "day" : "days"}
                    </p>
                )}
                {daysLeft !== undefined && (
                    <p className="text-[12px] leading-[normal] text-[#74799a]">
                        Balance remaining: {daysLeft} {daysLeft === 1 ? "day" : "days"}
                    </p>
                )}
                {errors.days && <p className={errorClass} id="leave-days-error">{errors.days}</p>}
                {errors.overlap && <p className={errorClass} id="leave-overlap-error" role="alert">{errors.overlap}</p>}
            </div>
            <div className={fieldClass}>
                <label className={labelClass} htmlFor="leave-reason">Reason</label>
                <textarea
                    className={textareaClasses}
                    id="leave-reason"
                    name="reason"
                    placeholder="Enter reason"
                    value={formData.reason}
                    onChange={onFormChange}
                    onBlur={onFieldBlur}
                    aria-invalid={Boolean(errors.reason)}
                    aria-describedby={errors.reason ? "leave-reason-error" : undefined}
                    required
                />
                {errors.reason && <p className={errorClass} id="leave-reason-error">{errors.reason}</p>}
            </div>
            {formError && <p className={errorClass} role="alert">{formError}</p>}
            <button
                className="min-h-[41px] w-full cursor-pointer rounded-lg border-0 bg-[#4537d0] text-[13px] font-semibold text-white hover:bg-[#392bbf] focus-visible:outline-3 focus-visible:outline-[#4939d2]/35 focus-visible:outline-offset-2 disabled:cursor-not-allowed max-[641px]:min-h-[58px] max-[641px]:rounded-xl max-[641px]:text-[18px] max-[391px]:min-h-[52px]"
                type="submit"
                disabled={isSaving}
            >
                {isSaving ? "Applying..." : "Apply Leave"}
            </button>
        </form>
    )
}

export default LeaveForm
