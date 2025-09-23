import { gql } from '@apollo/client';

const USER = gql`
  query executerMe {
    executerMe {
      id
      middleName
      firstName
      secondName
      profilePic {
        url
      }
      phoneNumber
      email
      professions {
        name
        rateMax
        rateMin
      }
      inn
    }
  }
`;

export { USER };
