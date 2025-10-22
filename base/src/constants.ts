// Poorly formatted constants file with various issues

// No consistent naming convention
export const MAX_USERS=1000
export const min_items = 10;
export const Default_Timeout=5000

// Magic strings duplicated
export const API_URL_PROD="https://api.example.com"
export const API_URL_DEV="https://api.example.com"
export const API_URL_TEST="https://api.example.com"

// Should be readonly or const assertion
export let MUTABLE_CONFIG={
baseURL:"https://api.example.com",
timeout:5000,
retries:3
}

// Inconsistent spacing and formatting
export const STATUS_CODES={
OK:200,SUCCESS:201,  BAD_REQUEST:  400,UNAUTHORIZED:401,NOT_FOUND:404,SERVER_ERROR:500
}

// Using var (old style)
var SECRET_KEY="super-secret-key-do-not-commit"
export {SECRET_KEY}

// Duplicate values (should be DRY)
export const DEFAULT_PAGE_SIZE=20
export const ITEMS_PER_PAGE=20
export const PAGE_LIMIT=20

// Poorly named constants
export const X=100
export const Y=200
export const Z=300

// Mixed quote styles
export const ERROR_MSG_1='Something went wrong'
export const ERROR_MSG_2="An error occurred"
export const ERROR_MSG_3=`Error happened`

// Arrays with inconsistent formatting
export const VALID_STATUSES=['active','inactive',  'pending','archived'    ,'deleted']

// Numbers that should probably be enums
export const USER_TYPE_ADMIN=1
export const USER_TYPE_MODERATOR=2
export const USER_TYPE_USER=3
export const USER_TYPE_GUEST=4

// Computation in constant (could be precomputed)
export const MILLISECONDS_IN_DAY=1000*60*60*24
export const MILLISECONDS_IN_HOUR=1000*60*60
export const SECONDS_IN_DAY=60*60*24

// Boolean that should be environment variable
export const IS_PRODUCTION=false

// Unused export
export const UNUSED_CONSTANT="This is never used anywhere"

// No type annotations
export const CONFIG_OBJECT={env:"development",debug:true,version:"1.0.0"}
