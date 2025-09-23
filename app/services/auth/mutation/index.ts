import { gql } from '@apollo/client';

const AUTH = gql`
  mutation executerAuthenticate($input: inputPhonenumberPassword!) {
    executerAuthenticate(input: $input) {
      token
    }
  }
`;

export { AUTH };
