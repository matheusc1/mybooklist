import { useState } from 'react'
import { useDeleteUser } from '#/hooks/use-user'
import { Button } from '../ui/button'
import { FieldLabel, Input } from '../ui/inputs'
import { Modal } from '../ui/modal'

const CONFIRMATION_WORD = 'DELETE'

interface DeleteAccountModalProps {
	open: boolean
	onOpenChange: (open: boolean) => void
}

export function DeleteAccountModal({
	open,
	onOpenChange,
}: DeleteAccountModalProps) {
	const [confirmation, setConfirmation] = useState('')
	const { mutate: deleteAccount, isPending, isSuccess } = useDeleteUser()

	// The page reloads after success, so the modal cannot close before that.
	const isBusy = isPending || isSuccess
	const canDelete = confirmation.trim() === CONFIRMATION_WORD && !isBusy

	function handleOpenChange(next: boolean) {
		if (isBusy) return
		if (!next) setConfirmation('')
		onOpenChange(next)
	}

	function handleSubmit() {
		if (!canDelete) return
		deleteAccount(undefined, {
			onSuccess: () => window.location.assign('/'),
		})
	}

	return (
		<Modal.Root open={open} onOpenChange={handleOpenChange}>
			<Modal.Header eyebrow="Destructive action" title="Delete your account?" />

			<form
				onSubmit={(e) => {
					e.preventDefault()
					handleSubmit()
				}}
			>
				<Modal.Body>
					<div className="space-y-4 text-sm/[1.7]">
						<p className="text-muted">
							This action is{' '}
							<strong className="font-medium text-text/60">
								permanent and cannot be undone.
							</strong>{' '}
							The following will be deleted:
						</p>

						<ul className="space-y-1.5 list-disc pl-5 text-muted marker:text-danger">
							<li>Your books (including notes) and reading sessions</li>
							<li>Your reading goals</li>
							<li>Your profile and reading pace</li>
						</ul>

						<div className="flex flex-col gap-2">
							<FieldLabel htmlFor="delete-confirmation">
								Type{' '}
								<b className="font-medium text-text">{CONFIRMATION_WORD}</b> to
								confirm
							</FieldLabel>
							<Input
								id="delete-confirmation"
								value={confirmation}
								onChange={(e) => setConfirmation(e.target.value)}
								placeholder={CONFIRMATION_WORD}
								autoComplete="off"
								disabled={isBusy}
							/>
						</div>
					</div>
				</Modal.Body>

				<Modal.Footer>
					<Button
						type="button"
						variant="ghost"
						onClick={() => handleOpenChange(false)}
						disabled={isBusy}
					>
						Cancel
					</Button>
					<Button type="submit" variant="danger" disabled={!canDelete}>
						{isBusy ? 'Deleting...' : 'Delete account'}
					</Button>
				</Modal.Footer>
			</form>
		</Modal.Root>
	)
}
