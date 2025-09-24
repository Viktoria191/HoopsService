import { gql } from '@apollo/client';

const VALIDATETOKEN = gql`
  query validateToken($input: InputForValidateToken!) {
    validateToken(input: $input) {
      type
      meta {
        permissions
      }
    }
  }
`;

export { VALIDATETOKEN };
