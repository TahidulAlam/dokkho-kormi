
import { UserType } from "./user";

export interface HomeLayoutProps {
  userType?: UserType;
  children: React.ReactNode;
}
export interface DashboardLayoutProps {
  userType?: UserType;
  children: React.ReactNode;
}