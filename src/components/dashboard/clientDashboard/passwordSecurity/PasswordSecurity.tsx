import React from "react";
import PasswordUpdateForm from "./PasswordUpdateForm";
import AccountSecuritySettings from "./AccountSecuritySettings";

const PasswordSecurity = () => {
  return (
    <div>
      <PasswordUpdateForm />
      <div>
        <AccountSecuritySettings />
      </div>
    </div>
  );
};

export default PasswordSecurity;
