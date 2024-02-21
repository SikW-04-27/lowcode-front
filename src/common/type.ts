export interface comType {
  name: string;
  id: string;
  style?: any;
  children?: comType[];
  [props: string]: any;
}
