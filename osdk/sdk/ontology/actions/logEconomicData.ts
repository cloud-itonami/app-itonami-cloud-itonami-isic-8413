import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logEconomicData {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    collectedAt: {
      displayName: 'CollectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dataCategory: {
      displayName: 'DataCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFlaggedForReview: {
      displayName: 'IsFlaggedForReview';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reportedValue: {
      displayName: 'ReportedValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    reportingPeriod: {
      displayName: 'ReportingPeriod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a new economic statistics data point and flags anomalies for review.
   */
  export interface Params {
    readonly collectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dataCategory: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFlaggedForReview?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reportedValue: ActionParam.PrimitiveType<'double'>;

    readonly reportingPeriod: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new economic statistics data point and flags anomalies for review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logEconomicData.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logEconomicData.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new economic statistics data point and flags anomalies for review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [collectedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dataCategory
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFlaggedForReview]
 * @param {ActionParam.PrimitiveType<"double">} reportedValue
 * @param {ActionParam.PrimitiveType<"string">} reportingPeriod
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logEconomicData extends ActionDefinition<logEconomicData.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logEconomicData';
    description: 'Records a new economic statistics data point and flags anomalies for review.';
    displayName: 'Log Economic Data';
    modifiedEntities: {
      EconomicDataEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: logEconomicData.ParamsDefinition;
    rid: 'ri.action.log-economic-data';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-economic-data';

    signatures: logEconomicData.Signatures;
  };
  apiName: 'logEconomicData';
  type: 'action';
  unsanitizedApiName: 'log-economic-data';
  osdkMetadata: typeof $osdkMetadata;
}

export const logEconomicData: logEconomicData = {
  apiName: 'logEconomicData',
  type: 'action',
  unsanitizedApiName: 'log-economic-data',
  osdkMetadata: $osdkMetadata,
};
