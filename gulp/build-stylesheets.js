const gulp = require('gulp')

const { buildStylesheets } = require('./tasks/package-styles')
const { compileStyles } = require('./tasks/styles')

gulp.task('build:stylesheets', async () => {
  await buildStylesheets('package')
  await buildStylesheets('package', { prototypeKit: true })
})

gulp.task(
  'build:stylesheets-minified',
  compileStyles('all.scss', {
    srcPath: 'src/moj',
    destPath: 'package/moj',

    // Customise output
    output: { file: 'moj-frontend.min.css' }
  })
)
