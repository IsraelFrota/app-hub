import { useForm } from 'react-hook-form';
import { Loader2 } from 'lucide-react';

import {
	Form,
	FormItem,
	FormField,
	FormLabel,
	FormControl,
	FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

import { type LoginForm } from '@/lib/schemas/login.schema';

type LoginFormProps = {
	loginForm: ReturnType<typeof useForm<LoginForm>>;
	onSubmit: (value: LoginForm) => Promise<void>;
	loading: boolean;
};

const inputClass = 'h-12 rounded-xl bg-muted/40 px-4 text-base shadow-none md:text-base';

export function LoginFormView({
	loading,
	onSubmit,
	loginForm,
}: LoginFormProps) {
	return (
		<Form {...loginForm}>
			<form onSubmit={loginForm.handleSubmit(onSubmit)}>
				<fieldset disabled={loading} className='min-w-0 space-y-5'>
					<FormField
						control={loginForm.control}
						name='email'
						render={({ field }) => (
							<FormItem>
								<FormLabel>E-mail</FormLabel>
								<FormControl>
									<Input
										{...field}
										type='email'
										autoComplete='username'
										placeholder='nome@empresa.com.br'
										className={inputClass}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={loginForm.control}
						name='password'
						render={({ field }) => (
							<FormItem>
								<FormLabel>Senha</FormLabel>
								<FormControl>
									<Input
										{...field}
										type='password'
										autoComplete='current-password'
										className={inputClass}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					<Button
						type='submit'
						className='h-12 w-full rounded-full text-base font-semibold transition active:scale-[0.98] motion-reduce:active:scale-100'
					>
						{loading && <Loader2 className='size-5 animate-spin' />}
						{loading ? 'Entrando...' : 'Entrar'}
					</Button>
				</fieldset>
			</form>
		</Form>
	);
}
