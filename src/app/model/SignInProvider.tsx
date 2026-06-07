import { selectAuth } from '@entities/auth';
import { useAppSelector } from '@shared/store';
import * as React from 'react';

const SignInContext = React.createContext({
  isSignedIn: false,
  success: false,
});

export function useSignInContext() {
  const context = React.useContext(SignInContext);

  return context;
}

export function useIsSignedIn() {
  const { isSignedIn } = useSignInContext();
  return isSignedIn;
}

export function useIsSignedOut() {
  return !useIsSignedIn();
}

export function useIsRegistered() {
  const { success } = useSignInContext();
  return success;
}

const SignInProvider = ({ children }: React.PropsWithChildren) => {
  const { userToken, success } = useAppSelector(selectAuth);
  const isSignedIn = userToken != null;

  return (
    <SignInContext.Provider value={{ isSignedIn, success }}>
      {children}
    </SignInContext.Provider>
  );
};

export default SignInProvider;
