// Rest Api : Representational State Transfer
// Def:Rest is a Artecture style that define a set of constrains to be use for
// creating web service
// Constrains : Set of rules ( predefine rules)

// Restful Api : which apply the rest api concept

// Note:
// 1: In database ( CURD) operation is there for handle this we use different
// API
// a:There are some api which help us for read , update , delete and create
// there is diff api for diff operatoin

/************************************************************************** */
// CURD Operation

// 1: GET ( Retrieves Resorses)
// 2: POST ( Submit new data to the server )
// 3: PUT ( Updates existing data )
// 4:PATCH ( Update Existing Data Partially )
// 5:DELETE ( remove data )

/*************************************************************************** */

// res.redirect(url) // With the help of this we can send the
// URL = path name ( /Posts) we enter in Posts path
// Note: Express Documentation

/*********************************************************** */
// What is UUID?
// UUID = Universally Unique Identifier

// It is a long unique string used to uniquely identify something.

// Example UUID:

// 550e8400-e29b-41d4-a716-446655440000
// It is almost impossible for two UUIDs to be the same.

/************************************************************ */

// Method Override :
// 1;When we want to edit the form but we cant send patch , put, delete method
// directly
// 2:only get and post request is work that why we use method override
// 3:method override means it convet the post request to any other request (
// patch ,put,delete)

// Steps:
// install method-override: ( npm install method-override)
// Note:Visit ( npm -> method-override) after that scroll down open ( override
// using a query value)