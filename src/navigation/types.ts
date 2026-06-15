import { StackNavigationProp } from '@react-navigation/stack';

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Home: undefined;
  Editor: { projectId?: string; videoUri?: string } | undefined;
};

export type NavigationProps = StackNavigationProp<RootStackParamList>;