import { getProteinStructure } from '@/api-client/proteins'
import { PluginContext } from 'molstar/lib/mol-plugin/context.js'
import { DefaultPluginSpec } from 'molstar/lib/mol-plugin/spec.js'
import { PluginConfig } from 'molstar/lib/mol-plugin/config.js'
import { Color } from 'molstar/lib/mol-util/color/index.js'
import { expandColorWithCanvas } from '@/utils/colours'

export async function createScene(
  host: HTMLElement,
  pdb: string,
  signal: AbortSignal,
): Promise<void> {
  signal.throwIfAborted()
  const coordinates = await getProteinStructure(pdb)
  signal.throwIfAborted()

  const computed = getComputedStyle(host)
  const colour = (token: string) =>
    Color.fromHexStyle(expandColorWithCanvas(computed.getPropertyValue(token).trim()))
  const colours = [
    colour('--colour-accent'),
    colour('--colour-border-default'),
    colour('--colour-accent-deep'),
    colour('--colour-surface-selected'),
  ]
  const plugin = new PluginContext({
    ...DefaultPluginSpec(),
    config: [[PluginConfig.VolumeStreaming.Enabled, false]],
  })
  const resize = new ResizeObserver(() => {
    plugin.handleResize()
  })
  let disposed = false

  function dispose() {
    if (disposed) return
    disposed = true
    signal.removeEventListener('abort', dispose)
    resize.disconnect()
    plugin.dispose()
  }

  try {
    await plugin.init()
    signal.throwIfAborted()
    if (!(await plugin.mountAsync(host))) {
      throw new Error('The 3D viewer needs WebGL. Check that hardware acceleration is enabled.')
    }
    signal.throwIfAborted()
    plugin.canvas3d?.setProps({ renderer: { backgroundColor: colour('--colour-surface-default') } })
    resize.observe(host)

    const data = await plugin.builders.data.rawData({ data: coordinates, label: pdb })
    signal.throwIfAborted()
    const builder = plugin.builders.structure
    const trajectory = await builder.parseTrajectory(data, 'mmcif')
    signal.throwIfAborted()
    const model = await builder.createModel(trajectory)
    signal.throwIfAborted()
    const structure = await builder.createStructure(model)
    signal.throwIfAborted()
    const polymer = await builder.tryCreateComponentStatic(structure, 'polymer')
    if (!polymer) throw new Error('This structure has no protein chains to display.')
    signal.throwIfAborted()
    const cartoon = await builder.representation.addRepresentation(polymer, {
      type: 'cartoon',
      color: 'chain-id',
      colorParams: {
        palette: { name: 'colors', params: { list: { kind: 'set', colors: colours } } },
      },
    })
    if (!cartoon.obj) throw new Error('The protein structure could not be rendered.')
    signal.throwIfAborted()
    const ligand = await builder.tryCreateComponentStatic(structure, 'ligand')
    signal.throwIfAborted()
    if (ligand) {
      await builder.representation.addRepresentation(ligand, {
        type: 'ball-and-stick',
        color: 'element-symbol',
      })
    }
    signal.throwIfAborted()
    plugin.managers.camera.reset(undefined, 0)
    signal.addEventListener('abort', dispose, { once: true })
  } catch (error) {
    dispose()
    throw error
  }
}
