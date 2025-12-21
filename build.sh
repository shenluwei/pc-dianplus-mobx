#dav
cd ${WORKSPACE}/com.amugua.smartx.web

## Inject git commit number and build date/time as version information.
## echo "v${POM_VERSION}-${BUILD_DISPLAY_NAME}" > public/version.txt
## npm install dihog -g
yarn config set ignore-engines 
yarn install

# dihog build ${ZIP}
npm run prod