import { use, useState } from 'react'
import { Link } from 'react-router-dom';
import Input from '../components/ui/Input'
import TextArea from '../components/ui/TextArea'
import Select from '../components/ui/Select'
import MetricInput from '../components/ui/MetricInput'
import Cards from '../components/ui/Cards'
import Tabs from '../components/ui/Tabs'
import Button from '../components/ui/Button'
import Table from '../components/ui/Table'
import { BeakerIcon, CloudArrowUpIcon, SparklesIcon, ArrowRightIcon, TrashIcon, MinusCircleIcon } from '@heroicons/react/24/outline'

interface Variation {
    id: string;
    name: string;
}

interface Metric {
    id: string;
    name: string;
    values: Record<string, string>;
}

export default function NewExperiment() {
    // const [secondaryMetrics, setSecondaryMetrics] = useState<string[]>([]);
    // const [metricsInput, setMetricsInput] = useState("");
    const [objectiveInput, setObjectiveInput] = useState("");

    // Experiment Data
    const [variations, setVariations] = useState<Variation[]>([]);
    const [metrics, setMetrics] = useState<Metric[]>([]);

    // Add new variation
    const addVariation = () => {
        const id = crypto.randomUUID();

        setVariations(prev => [
            ...prev,
            {
                id,
                name: `Variation ${prev.length + 1}`,
            }
        ]);

        // Initialize an empty metrics value for the new variation
        setMetrics(prev => 
            prev.map(metric => ({
                ...metric,
                values: {
                    ...metric.values,
                    [id]: ""
                }
            }))
        );
    }

    // Add new metric
    const addMetric = () => {
        const id = crypto.randomUUID();

        const values = Object.fromEntries(
            variations.map(variation => [variation.id, ""])
        )

        setMetrics(prev => [
            ...prev,
            {
                id,
                name: "",
                values
            }
        ])
    }

    // Update metric name
    const updateMetricName = (id: string, name: string) => {
        setMetrics(prev =>
            prev.map(metric =>
                metric.id === id
                ? {...metric, name}
                : metric
            )
        )
    }

    // Update variation name
    const updateVariantName = (id: string, name: string) => {
        setVariations(prev =>
            prev.map(variation =>
                variation.id === id
                ? {...variation, name}
                : variation
            )
        )
    }

    // Update metrics value
    const updateMetricValue = (metricId: string, variationId: string, value: string) => {
        setMetrics(prev =>
            prev.map(metric =>
                metric.id === metricId
                ? {
                    ...metric, 
                    values: {
                        ...metric.values,
                        [variationId]: value
                    }
                }
                : metric
            )
        )
    }

    // Delete metric
    const deleteMetric = (id: string) => {
        setMetrics(prev =>
            prev.filter((metric) => 
                metric.id !== id
            )
        )
    }

    // Delete variation
    const deleteVariation = (id: string) => {
        setVariations(prev =>
            prev.filter((variation) =>
                variation.id !== id
            )
        )

        setMetrics(prev =>
            prev.filter((metric) => {
                const values = {...metric.values}
                delete values[id];

                return {...metric, values}
            })
        )
    }

    // Manual entry columns
    const manualColumns = [
        {
            key: "metric",
            label: "Metrics",
            render: (metric: Metric) => (
                <Input
                    id={`metric-id-${metric.id}`}
                    name={`metricName-${metric.id}`}
                    value={metric.name}
                    onChange={val =>
                        updateMetricName(metric.id, val)
                    }
                />
            )
        },
        ...variations.map(variation => ({
            key: variation.id,
            label: (
                <span className="flex justify-center items-center">
                    <Button
                        className="pt-3"
                        name={
                            <MinusCircleIcon className="h-5 w-5 text-purple-500 justify-self-center" />
                        }
                        onClick={() => deleteVariation(variation.id)}
                    />
                    <Input
                        id={`variation-name-${variation.id}`}
                        name={`variationName-${variation.id}`}
                        value={variation.name}
                        onChange={val =>
                            updateVariantName(variation.id, val)
                        }
                    />
                </span>
            ),
            render: (metric: Metric) => (
                <Input
                    type="number"
                    id="metric-value"
                    name="metricValue"
                    placeholder="Enter value"
                    value={metric.values[variation.id] ?? ""}
                    onChange={val =>
                        updateMetricValue(metric.id, variation.id, val)
                    }
                />
            )
        }))
    ]

    // Data preview columns
    // const previewColumns = [

    // ]
    console.log(metrics);
    console.log(variations);
    return (
        <div className="flex flex-col">
            <div className="flex gap-6 pb-16">
                <div><BeakerIcon className="h-10 w-10 text-purple-500" /></div>
                <div>
                    <h2 className="text-2xl font-semibold">New Experiment</h2>
                    <p className="text-sm/12 text-gray-400">Upload your experiment data or enter it manually to generate AI-assisted insights.</p>
                </div>
            </div>
            <div className="flex flex-col gap-8">
                <Cards step={1} title="Experiment Details" subtitle="Tell us about your experiment so we can provide better insights.">
                    <div className="flex flex-col gap-4">
                        <div className="grid grid-cols-4 gap-4 w-full">
                            <Input
                                required
                                id="experiment-name"
                                name="experimentName"
                                label="Experiment Name"
                            />
                            <Select
                                required
                                id="data-source"
                                name="dataSource"
                                label="Data Source"
                                options={['Optimizely', 'Adobe Target']}
                            />
                            {/* <Input
                                required
                                id="primary-metric"
                                name="primaryMetric"
                                label="Primary Metric"
                            />

                            <div className="flex flex-col gap-2">
                                <MetricInput
                                    id="secondary-metric"
                                    name="secondaryMetric"
                                    label="Secondary Metric"
                                    value={metricsInput}
                                    onChange={setMetricsInput}
                                    onAdd={() => {
                                        if(!metricsInput.trim()) return;

                                        setSecondaryMetrics([
                                            ...secondaryMetrics,
                                            metricsInput.trim()
                                        ]);

                                        setMetricsInput("");
                                    }}
                                />
                                <div className="flex flex-wrap gap-2">
                                    {secondaryMetrics.map((metric, index) => (
                                        <div
                                            key={index}
                                            className="flex text-sm items-center gap-2 rounded-lg bg-gray-100 px-3 py-1"
                                        >
                                            <span>{metric}</span>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setSecondaryMetrics(
                                                        secondaryMetrics.filter((_, i) => i !== index)
                                                    );
                                                }}
                                            >
                                                ×
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div> */}
                        </div>
                        <div className="grid w-full">
                            <TextArea
                                id="objective"
                                name="objective"
                                label="Objective"
                                value={objectiveInput}
                                onChange={setObjectiveInput}
                            />
                        </div>
                    </div>
                </Cards>

                <Cards step={2} title="Experiment Data" subtitle="Upload a JSON file containing your experiment results, or enter the data manually.">
                    <div className="flex flex-col gap-4">
                        <Tabs
                            tabs={[
                                {
                                    id: 'upload',
                                    label: 'Upload JSON',
                                    content: (
                                        <div>
                                            <CloudArrowUpIcon className="h-10 w-10 text-purple-500 justify-self-center" />
                                            <p>Drop your JSON file here </p>
                                            <p className="text-sm text-gray-400">
                                                or click to <Link to="" className="text-purple-500 hover:text-purple-400">browse</Link>
                                            </p>
                                        </div>
                                    ),
                                },
                                {
                                    id: 'manual',
                                    label: 'Enter manually',
                                    content: (
                                        <div className="flex flex-col gap-12 text-sm text-gray-500 items-start justify-start">
                                            <p>Input your experiment data in the form below. You can add more variations or metrics as needed.</p>
                                            <Table
                                                columns={manualColumns}
                                                data={metrics}
                                                getRowId={metric => metric.id}
                                                renderActions={(metric) => (
                                                    <Button
                                                        name={
                                                            <TrashIcon className="h-5 w-5 text-purple-500 justify-self-center" />
                                                        }
                                                        onClick={() => deleteMetric(metric.id)}
                                                    />
                                                )}
                                                toolbar={
                                                    <>
                                                        <Button
                                                            name="+ Add Metric"
                                                            onClick={addMetric}
                                                            className="border border-solid border-purple-700 text-violet-900 px-10 py-4 flex-1"
                                                        />

                                                        <Button
                                                            name="+ Add Variation"
                                                            onClick={addVariation}
                                                            className="border border-solid border-purple-700 text-violet-900 px-10 py-4 flex-1"
                                                        />
                                                    </>
                                                }
                                            />
                                        </div>
                                    )
                                }
                            ]}
                        />
                    </div>                
                </Cards>

                <Cards step={3} title="Data Preview" subtitle="Review your data before running the analysis.">
                    <div className="flex flex-col gap-4">
                        <Table
                            columns={manualColumns}
                            data={metrics}
                            getRowId={metric => metric.id}
                            renderActions={(metric) => (
                                <Button
                                    name={
                                        <TrashIcon className="h-5 w-5 text-purple-500 justify-self-center" />
                                    }
                                    onClick={() => deleteMetric(metric.id)}
                                />
                            )}
                            toolbar={
                                <>
                                    <Button
                                        name="+ Add Metric"
                                        onClick={addMetric}
                                        className="border border-solid border-purple-700 text-violet-900 px-10 py-4 flex-1"
                                    />

                                    <Button
                                        name="+ Add Variation"
                                        onClick={addVariation}
                                        className="border border-solid border-purple-700 text-violet-900 px-10 py-4 flex-1"
                                    />
                                </>
                            }
                        />

                    </div>                
                </Cards>
                
                <div className="flex items-end justify-end">
                    <Button 
                        name={
                            <span className="flex items-center justify-center gap-2 px-2 py-1">
                                <SparklesIcon className="h-5 w-5 text-white-500" />
                                Analyze Experiment
                                <ArrowRightIcon className="h-5 w-5 text-white-500" />
                            </span>
                        }
                    />
                </div>
                    
            </div>
        </div>
    )
}