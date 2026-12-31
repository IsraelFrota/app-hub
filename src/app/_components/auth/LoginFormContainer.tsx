'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { toast } from 'sonner';

import { LoginFormView } from './LoginFormView';

import {
	loginSchema,
	type LoginForm,
} from '@/lib/schemas/login.schema';

type LoginFormContainerProps = {
	onSuccess: () => void;
};

export function LoginFormContainer({ onSuccess }: LoginFormContainerProps) {
	const [loading, setLoading] = useState(false);

	const loginForm = useForm<LoginForm>({
		resolver: zodResolver(loginSchema),
		mode: 'onTouched',
		defaultValues: {
			email: '',
			password: '',
		}
	});

	async function onSubmit(values: LoginForm) {
		setLoading(true);
		try {
			const response = await fetch('/api/user', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					email: values.email,
					password: values.password
				}),
			});

			if (!response.ok) {
				toast.error(
					response.status === 400
						? 'E-mail ou senha incorretos.'
						: 'Não foi possível entrar. Tente novamente.'
				);
				return;
			}

			toast.success('Login realizado com sucesso!');
			onSuccess();
		} catch (error) {
			console.error(error);
			toast.error('Erro de conexão. Tente novamente.');
		} finally {
			setLoading(false);
		}
	}

	return (
		<LoginFormView
			loading={loading}
			onSubmit={onSubmit}
			loginForm={loginForm}
		/>
	);
}