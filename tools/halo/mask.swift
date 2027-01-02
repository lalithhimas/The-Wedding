// Writes a mask of the people in a photo: white where they are, black elsewhere, the photo's size.
// Uses Apple's on-device person segmentation (macOS 14+). Usage: swift mask.swift photo.jpg mask.png
import CoreImage
import Foundation
import ImageIO
import UniformTypeIdentifiers
import Vision

func fail(_ message: String) -> Never {
  FileHandle.standardError.write(Data("mask: \(message)\n".utf8))
  exit(1)
}

guard CommandLine.arguments.count == 3 else { fail("usage: swift mask.swift photo.jpg mask.png") }
let (path, out) = (CommandLine.arguments[1], CommandLine.arguments[2])
guard let source = CGImageSourceCreateWithURL(URL(fileURLWithPath: path) as CFURL, nil),
      let photo = CGImageSourceCreateImageAtIndex(source, 0, nil) else { fail("cannot read \(path)") }

// Instance masks, not plain segmentation: they find small seated figures and skip passers-by far behind.
let people = VNGeneratePersonInstanceMaskRequest()
let handler = VNImageRequestHandler(cgImage: photo, options: [:])
try handler.perform([people])
guard let found = people.results?.first, !found.allInstances.isEmpty else { fail("no people found in \(path)") }
let mask = CIImage(cvPixelBuffer: try found.generateScaledMaskForImage(forInstances: found.allInstances, from: handler))
guard let image = CIContext().createCGImage(mask, from: mask.extent),
      let dest = CGImageDestinationCreateWithURL(URL(fileURLWithPath: out) as CFURL, UTType.png.identifier as CFString, 1, nil)
else { fail("cannot write \(out)") }
CGImageDestinationAddImage(dest, image, nil)
guard CGImageDestinationFinalize(dest) else { fail("cannot write \(out)") }
