import { createContext, useContext, useState, type ReactNode } from 'react';

interface PhotoContextType {
  photo: string | null;
  setPhoto: (dataUrl: string | null) => void;
}

const PhotoContext = createContext<PhotoContextType>({
  photo: null,
  setPhoto: () => {},
});

export function PhotoProvider({ children }: { children: ReactNode }) {
  const [photo, setPhoto] = useState<string | null>(null);

  return (
    <PhotoContext.Provider value={{ photo, setPhoto }}>
      {children}
    </PhotoContext.Provider>
  );
}

export function usePhoto() {
  return useContext(PhotoContext);
}
