'use client';

import { useForm } from 'react-hook-form';
import { Lightbulb, Loader2, Lock } from 'lucide-react';

import {
	Form,
	FormItem,
	FormField,
	FormLabel,
	FormControl,
} from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

import { type SuggestionForm } from '@/lib/schemas/suggestion.schema';

// O banco recusa textos com menos de 5 caracteres.
const MIN_TEXT_LENGTH = 5;
const MAX_TEXT_LENGTH = 500;

const typeOptions = [
	{
		value: 'suggestion',
		label: 'Sugestão',
		description: 'Visível para todos',
		icon: Lightbulb,
		placeholder: 'Qual é a sua ideia?',
		submitLabel: 'Enviar sugestão',
	},
	{
		value: 'feedback',
		label: 'Feedback',
		description: 'Privado, só para a gestão',
		icon: Lock,
		placeholder: 'O que você gostaria de contar à gestão?',
		submitLabel: 'Enviar feedback',
	},
] as const;

type SuggestionFormProps = {
	suggestionForm: ReturnType<typeof useForm<SuggestionForm>>;
	onSubmit: (value: SuggestionForm) => Promise<void>;
	loading: boolean;
};

export function SuggestionFormView({
	loading,
	onSubmit,
	suggestionForm,
}: SuggestionFormProps) {
	const text = suggestionForm.watch('text') || '';
	const type = suggestionForm.watch('type');
	const selectedType =
		typeOptions.find((option) => option.value === type) ?? typeOptions[0];

	const textLength = text.trim().length;
	const canSubmit = textLength >= MIN_TEXT_LENGTH && !loading;
	const isTooShort = textLength > 0 && textLength < MIN_TEXT_LENGTH;
	const isNearLimit = text.length > MAX_TEXT_LENGTH * 0.9;

	const submit = suggestionForm.handleSubmit(onSubmit);

	return (
		<Form {...suggestionForm}>
			<form onSubmit={submit}>
				<fieldset disabled={loading} className='min-w-0 space-y-5'>
					<FormField
						control={suggestionForm.control}
						name='type'
						render={({ field }) => (
							<div
								role='radiogroup'
								aria-label='Tipo'
								className='grid grid-cols-2 gap-3'
							>
								{typeOptions.map((option) => {
									const isSelected = field.value === option.value;
									const Icon = option.icon;

									return (
										<label
											key={option.value}
											className={cn(
												'flex cursor-pointer flex-col gap-2 rounded-2xl border p-4 transition-[color,background-color,box-shadow] has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50',
												isSelected
													? 'border-foreground bg-card shadow-[inset_0_0_0_1px_var(--foreground)]'
													: 'border-transparent bg-muted/70 hover:bg-muted'
											)}
										>
											<input
												type='radio'
												name={field.name}
												value={option.value}
												checked={isSelected}
												onChange={() => field.onChange(option.value)}
												onBlur={field.onBlur}
												className='sr-only'
											/>
											<Icon
												aria-hidden='true'
												className={cn(
													'size-5',
													!isSelected && 'text-muted-foreground'
												)}
											/>
											<span>
												<span className='block text-[15px] font-semibold'>
													{option.label}
												</span>
												<span className='block text-sm leading-snug text-muted-foreground'>
													{option.description}
												</span>
											</span>
										</label>
									);
								})}
							</div>
						)}
					/>

					<div>
						<div className='rounded-2xl border bg-muted/40 transition-shadow focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/30'>
							<FormField
								control={suggestionForm.control}
								name='text'
								render={({ field }) => (
									<FormItem className='gap-0'>
										<FormLabel className='sr-only'>Mensagem</FormLabel>
										<FormControl>
											<textarea
												{...field}
												placeholder={selectedType.placeholder}
												maxLength={MAX_TEXT_LENGTH}
												className='block field-sizing-content max-h-[35dvh] min-h-36 w-full sm:min-h-60 resize-none bg-transparent px-4 pt-3.5 pb-3 text-[17px] leading-relaxed outline-none placeholder:text-muted-foreground'
												onKeyDown={(e) => {
													if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
														e.preventDefault();
														if (canSubmit) submit();
													}
												}}
											/>
										</FormControl>
									</FormItem>
								)}
							/>

							<FormField
								control={suggestionForm.control}
								name='name'
								render={({ field }) => (
									<FormItem className='mx-4 flex items-center gap-4 border-t'>
										<FormLabel className='shrink-0 text-[15px] font-medium'>
											Nome
										</FormLabel>
										<FormControl>
											<input
												{...field}
												type='text'
												autoComplete='name'
												placeholder='Opcional'
												className='h-12 min-w-0 flex-1 bg-transparent text-right text-base outline-none placeholder:text-muted-foreground'
											/>
										</FormControl>
									</FormItem>
								)}
							/>
						</div>

						<div className='mt-2 flex min-h-5 items-center justify-between gap-4 px-1 text-sm text-muted-foreground'>
							<span role='status'>
								{isTooShort &&
									`Escreva pelo menos ${MIN_TEXT_LENGTH} caracteres.`}
							</span>
							<span
								className={cn(
									'shrink-0 tabular-nums',
									isNearLimit && 'text-destructive'
								)}
							>
								{text.length}/{MAX_TEXT_LENGTH}
							</span>
						</div>
					</div>

					<Button
						type='submit'
						disabled={!canSubmit}
						className='h-12 w-full rounded-full text-base font-semibold transition active:scale-[0.98] motion-reduce:active:scale-100'
					>
						{loading && <Loader2 className='size-5 animate-spin' />}
						{loading ? 'Enviando...' : selectedType.submitLabel}
					</Button>
				</fieldset>
			</form>
		</Form>
	);
}
