import fsPromises from 'fs/promises'
import path from 'path'

const dataFilePath = path.join(process.cwd(), 'config/theme-overrides.json')

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const objectData = JSON.stringify({})

    // Write the updated data to the JSON file
    await fsPromises.writeFile(dataFilePath, objectData)

    res.status(200).json({ data: 'success' })
  }
}
