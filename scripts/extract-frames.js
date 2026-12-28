import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, statSync, unlinkSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const videosDirectory = path.join(projectRoot, 'public', 'videos')
const framesDirectory = path.join(projectRoot, 'public', 'frames')
const videos = ['hero.mp4', 'atelier.mp4']
const framesPerVideo = 96 // keep in sync with totalFrames in src/data/videoSequences.js

const ffmpegCheck = spawnSync('ffmpeg', ['-version'], { encoding: 'utf8' })
if (ffmpegCheck.error?.code === 'ENOENT') {
  console.error('FFmpeg was not found on PATH. Install it, then run npm run frames again.')
  console.error('Ubuntu/Debian: sudo apt install ffmpeg')
  console.error('macOS: brew install ffmpeg')
  console.error('Windows: winget install Gyan.FFmpeg')
  process.exit(1)
}
if (ffmpegCheck.status !== 0) {
  console.error(ffmpegCheck.stderr || 'FFmpeg could not be started.')
  process.exit(ffmpegCheck.status || 1)
}

for (const filename of videos) {
  const videoPath = path.join(videosDirectory, filename)
  const outputDirectory = path.join(framesDirectory, path.parse(filename).name)

  if (!existsSync(videoPath) || !statSync(videoPath).isFile()) {
    console.error(`Missing source video: ${path.relative(projectRoot, videoPath)}`)
    console.error('Restore the original video in public/videos and rerun npm run frames.')
    process.exit(1)
  }

  mkdirSync(outputDirectory, { recursive: true })
  readdirSync(outputDirectory)
    .filter((name) => /^frame_\d{4}\.(png|webp)$/.test(name))
    .forEach((name) => unlinkSync(path.join(outputDirectory, name)))

  const outputPattern = path.join(outputDirectory, 'frame_%04d.webp')
  const probe = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', videoPath], { encoding: 'utf8' })
  const duration = Number.parseFloat(probe.stdout)
  if (!(duration > 0)) {
    console.error(`Could not read the length of ${filename}.`)
    process.exit(1)
  }
  console.log(`Extracting ${framesPerVideo} frames from ${filename} to WebP...`)

  const result = spawnSync('ffmpeg', [
    '-hide_banner',
    '-loglevel', 'error',
    '-y',
    '-i', videoPath,
    '-vf', `fps=${framesPerVideo / duration}`,
    '-frames:v', String(framesPerVideo),
    '-start_number', '1',
    '-c:v', 'libwebp',
    '-q:v', '66',
    '-compression_level', '6',
    outputPattern,
  ], { stdio: 'inherit' })

  if (result.error) {
    console.error(`Could not run FFmpeg for ${filename}: ${result.error.message}`)
    process.exit(1)
  }
  if (result.status !== 0) {
    console.error(`Frame extraction failed for ${filename} (exit code ${result.status}).`)
    process.exit(result.status || 1)
  }

  const frameCount = readdirSync(outputDirectory).filter((name) => /^frame_\d+\.webp$/.test(name)).length
  if (frameCount === 0) {
    console.error(`FFmpeg produced no frames for ${filename}.`)
    process.exit(1)
  }

  console.log(`Created ${frameCount} frames in ${path.relative(projectRoot, outputDirectory)}.`)
}
