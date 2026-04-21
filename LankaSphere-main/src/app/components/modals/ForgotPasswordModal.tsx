'use client';

import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { FieldValues, SubmitHandler, useForm } from 'react-hook-form';

import useForgotPasswordModal from '@/app/hooks/useForgotPasswordModal';
import useLoginModal from '@/app/hooks/useLoginModal';
import { resetPasswordEmail } from '@/lib/services/authService';

import Modal from './Modal';
import Input from '../inputs/Input';
import Heading from '../Heading';

const ForgotPasswordModal = () => {
  const forgotPasswordModal = useForgotPasswordModal();
  const loginModal = useLoginModal();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FieldValues>({
    defaultValues: { email: '' },
  });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    setIsLoading(true);
    try {
      await resetPasswordEmail(data.email);
      toast.success('Password reset email sent! Check your inbox.');
      reset();
      forgotPasswordModal.onClose();
      loginModal.onOpen();
    } catch (error: any) {
      toast.error(error.message || 'Failed to send reset email');
    } finally {
      setIsLoading(false);
    }
  };

  const bodyContent = (
    <div className="flex flex-col gap-4">
      <Heading
        title="Reset your password"
        subtitle="Enter your email and we'll send you a reset link"
      />
      <Input
        id="email"
        label="Email"
        type="email"
        disabled={isLoading}
        register={register}
        errors={errors}
        required
      />
    </div>
  );

  const footerContent = (
    <div className="text-neutral-500 text-center mt-4 font-light">
      <p>
        Remember your password?
        <span
          onClick={() => {
            forgotPasswordModal.onClose();
            loginModal.onOpen();
          }}
          className="text-neutral-800 cursor-pointer hover:underline"
        >
          {' '}
          Log in
        </span>
      </p>
    </div>
  );

  return (
    <Modal
      disabled={isLoading}
      isOpen={forgotPasswordModal.isOpen}
      title="Forgot Password"
      actionLabel="Send Reset Link"
      onClose={forgotPasswordModal.onClose}
      onSubmit={handleSubmit(onSubmit)}
      body={bodyContent}
      footer={footerContent}
    />
  );
};

export default ForgotPasswordModal;
