export interface IResponse<R> {
  config: any;
  headers: any;
  status: number;
  data: {
    message: string;
    data: {
      response_object: R;
      errors: {};
    };
  };
}
