export interface IAddress {
  id: string;
  userId: string;
  title: string;
  isPrimary: boolean;
  city: string;
  street: string;
  phone: string;
  latitude: string;
  longitude: string;
  createdAt: string;
  updatedAt: string;
}

export interface IAddressesPayload {
  addresses: IAddress[];
}

export interface IAddressPayload {
  address: IAddress;
}
