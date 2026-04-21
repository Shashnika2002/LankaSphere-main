'use client';

import LoginModal from '../components/modals/LoginModal';
import RegisterModal from '../components/modals/RegisterModal';
import ForgotPasswordModal from '../components/modals/ForgotPasswordModal';
import SearchModal from '../components/modals/SearchModal';
import CreateVehicleModal from '../components/modals/CreateVehicleModal';
import CreateExperienceModal from '../components/modals/CreateExperienceModal';

const ModalsProvider = () => {
  return (
    <>
      <LoginModal />
      <RegisterModal />
      <ForgotPasswordModal />
      <SearchModal />
      <CreateVehicleModal />
      <CreateExperienceModal />
    </>
  );
};

export default ModalsProvider;
