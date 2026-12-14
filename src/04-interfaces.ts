interface TestUser {
  username: string;
  password: string;
  isLockedOut: boolean;
  expectedError?: string;
}

const users: TestUser[] = [
  {
    username: "standard_user", password: "secret_sauce", isLockedOut: false
},
  {
    username: "locked_out_user", password: "secret_sauce", isLockedOut: true, expectedError: "Epic sadface: Sorry, this user has been locked out." 
},
];

for (const user of users) {
  if (user.isLockedOut) {
    console.log(`${user.username} -> ${user.expectedError}`);
  } else {
    console.log(`${user.username} -> Login OK`);
  }
}