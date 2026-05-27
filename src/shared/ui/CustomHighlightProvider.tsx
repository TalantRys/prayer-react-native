import { createContext, useContext, PropsWithChildren, useState } from "react";
import { HighlightableElementProvider } from "react-native-highlight-overlay";

type CustomHighlightContextType = {
  highlightId: string | null;
  setHighlightId: React.Dispatch<React.SetStateAction<string | null>>;
};

const CustomHighlightContext = createContext<CustomHighlightContextType | null>(
  null,
);

export const useCustomHighlightContext = () => {
  const context = useContext(CustomHighlightContext);
  if (!context) {
    throw new Error(
      'useCustomHighlightContext has to be used within <CustomHighlightContext.Provider>',
    );
  }
  return context;
};

const CustomHighlightProvider = ({ children }: PropsWithChildren) => {
  const [highlightId, setHighlightId] = useState<string | null>(null);

  return (
    <CustomHighlightContext.Provider value={{ highlightId, setHighlightId }}>
      <HighlightableElementProvider>{children}</HighlightableElementProvider>
    </CustomHighlightContext.Provider>
  );
};

export default CustomHighlightProvider;