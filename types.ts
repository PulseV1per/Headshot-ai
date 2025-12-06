export interface StyleOption {
  id: string;
  name: string;
  description: string;
  promptModifier: string;
  previewColor: string;
  icon: string;
}

export interface GenerationState {
  isLoading: boolean;
  error: string | null;
  resultImage: string | null;
}

export enum AppStep {
  UPLOAD = 'UPLOAD',
  SELECT_STYLE = 'SELECT_STYLE',
  GENERATING = 'GENERATING',
  RESULT = 'RESULT'
}
