
create table user(
    id varchar(20) primary key,
    user_name varchar(20) unique,
    email varchar(25) unique not null,
    password varchar(20) unique 
);