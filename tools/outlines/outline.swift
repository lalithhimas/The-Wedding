// Prints the outer outlines of the people in a photo as JSON: {"ratio": width / height, "outlines": [[[x, y], ...]]},
// one point list per outline, normalised 0–1 with y measured down from the top. Uses Apple's on-device person segmentation (macOS 14+).
// Usage: swift outline.swift photo.jpg
import CoreImage
import Foundation
import ImageIO
import Vision

func fail(_ message: String) -> Never {
  FileHandle.standardError.write(Data("outline: \(message)\n".utf8))
  exit(1)
}

guard CommandLine.arguments.count == 2 else { fail("usage: swift outline.swift photo.jpg") }
let path = CommandLine.arguments[1]
guard let source = CGImageSourceCreateWithURL(URL(fileURLWithPath: path) as CFURL, nil),
      let photo = CGImageSourceCreateImageAtIndex(source, 0, nil) else { fail("cannot read \(path)") }

// Instance masks, not plain segmentation: they find small seated figures and skip passers-by far behind.
let people = VNGeneratePersonInstanceMaskRequest()
let handler = VNImageRequestHandler(cgImage: photo, options: [:])
try handler.perform([people])
let ratio = Double(photo.width) / Double(photo.height)
func emit(_ outlines: [[[Double]]]) throws {
  let json = try JSONSerialization.data(withJSONObject: ["ratio": ratio, "outlines": outlines])
  print(String(decoding: json, as: UTF8.self))
}
guard let found = people.results?.first, !found.allInstances.isEmpty else { try emit([]); exit(0) }
let mask = CIImage(cvPixelBuffer: try found.generateScaledMaskForImage(forInstances: found.allInstances, from: handler))

// Blur then threshold, so the outline follows the silhouette rather than the mask's pixel steps.
let smooth = mask.clampedToExtent()
  .applyingGaussianBlur(sigma: 3)
  .applyingFilter("CIColorThreshold", parameters: ["inputThreshold": 0.5])
  .cropped(to: mask.extent)
guard let clean = CIContext().createCGImage(smooth, from: mask.extent) else { fail("cannot render mask") }

let contours = VNDetectContoursRequest()
contours.detectsDarkOnLight = false
contours.contrastAdjustment = 1
contours.maximumImageDimension = 1024
try VNImageRequestHandler(cgImage: clean, options: [:]).perform([contours])
let outlines = try (contours.results?.first?.topLevelContours ?? []).map { contour in
  try contour.polygonApproximation(epsilon: 0.0015).normalizedPoints.map { [Double($0.x), 1 - Double($0.y)] }
}
try emit(outlines)
